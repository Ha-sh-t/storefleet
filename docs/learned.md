what it is , why it exists , one example

Ticket: It represent one unit of work in professional environment, some say it like a issue or story or task or work item. instead of saying like go build the user module , fix this bug in xyz module. So, In professional environment we name a unit of work as ticket which consist of following - 
    > Title : ex - "Handle duplicate email or signup"
    > Description : the problem or short summary or requirement and why it matters
    > Acceptance Criteria : expected output or a checklist that define "done" ex- "returns 400 with email already registered" no raw 
                            MongoDB error is exposed"
    > Type and priority : bug or feature or it's a task and how urgent
    > Assignee and status : who owns it and where it stands like To Do -> In Progress -> In Review -> Done
    > An ID : it's main purpose to track back to this ticket , it used as reference in commits or in branch for ex- SF-12 can be used as 
        branch - feature/SF-12-duplicate-email or a commit fix:handle duplicate email on signup (SF-12)

tree: it's a small command line utility. It belongs to old unix utility and it's not necessary , you have other ways also to print a folder structure in terminal so that you can copy and paste it or review directly in terminal.
    find . -not -path '*/node_modules*' -not -path './.git*' 

    tree command to print folder structure - 
    tree -I 'node_modules|.git' (assuming you have installed tree - brew install tree) , you can use -a flag to include hidden files like .env 
    it would be like -: tree -a -I 'node-modules|.git'

.gitignore anchoring: a .gitignore applies to every folder beneath it. also one more thing if you have a .git already initialize in some repo say backend/ and later  you meant it to initialized outside backend so you can either use these ways-
    case1 : .git does not have any things yet or it's history not important 
        rm -rf backend/.git
        cd .. 
        git init
    note:rm -rf has no undo
    
    case2 : .git has important commits and you want to preserve it
    move .git from backend/ to outside (move git one level up)
    command -: mv backend/.git ./.git
                git add -A
                git commit -m "chore:move repo up one level"
UAT:

> git ls-files | grep -i env

1 Dec -
cwd vs __dirname : 
silent dotenv failure :
ES module import hoisting : 
listen callback vs the 'error' event :

2 Dec =
?

<!-- ------------------------------------------ 3rd Dec ------------------------------------------ -->
I learned that there is no err param in listener callback function. 
I used to write -
server.listen(3000,async (err)=>{
    if(err){

    }else{

    }
})
but here "if" check would never executed because there is no err here
second thing is , **server.listen** method call is actually return **server object**, also it is an EventEmitter (read official docs to understand it clearly , that what is listen is actually doing?) 
and if anything went wrong , node emitter.on() is listening that specific type of error(uncaught exception).
if you want to control the failure at this level you can do that but clear your reasoning like - 
why would you like to caught the error while server.listen fails?
would you like to exit after fail or keep process alive and why?
why do you want to keep connectDB() method call in listening callback ? 

learned types of error handling : 
Error-first callback - if (err) , the one which I just assert correctly while writing in listen callback
Thrown exception - tr/catch block , does not work in listen callback because server.listen exit even before executing callback so putting try/catch inside callback does not make sense(even there is no err to catch)
Promise rejection - .catch() or try/catch around await
Emitted event - emitter.on('error', handler) - this is the one which is handling server crash here

I came to know that callback passed to listen is shorthand for **.once('listening',callback)**.

terminologies - 
while mongoose is not connected and queries issued : command buffering
liveness : is the process running?
readiness : can it serve request properly right now?

what need to learn ?
- EventEmitter APIs 
- how process supervisors and load balancers handle failover in practice
- what mongoose does with queries while it's disconnected
- how errors travel through async express code

