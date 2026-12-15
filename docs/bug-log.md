symptom , root cause , fix , how I'd prevent it

DESIGN OBSERVATION:
if you observe connectDB() is called inside callback func of server.listen , so server start listening and accepting request even before mongodb connects to server. so request either go to buffer(db dependent requests) or a failure occur 
since db is not connected yet. it just this..nothing else you can interpret it as you want like say 1000s of request just came before db connection all are buffered so you can see a performance spike on db server, or you can interpret it as app readiness is low , it listening but not responding with any info.

File:server.js,line 4
bug: dead err branch 
description: err is being passed in callback but never listened , if -else can not listen any error if occur.

File:app.js,line 7
bug:unused import
description: handleUncoughtError middleware imported but never used