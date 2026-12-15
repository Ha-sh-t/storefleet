import server from "./app.js";
import { connectDB } from "./config/db.js";

const serverStar = server.listen(process.env.PORT, async (err) => {
  try{
    await connectDB();
    console.log(`server is running at http://localhost:${process.env.PORT}`);
  }catch(err){
    console.error("if is called ")
    console.log(`server failed with error ${err}`);
  }
});
