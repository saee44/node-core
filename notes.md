first install mysql2 pacakge
    -connects js code to mysql db
At first database is the server and js code is client 
--for js code to be server we need express pacakge 
    npm i express
server.js is the starting point of the app

    start at sever.js
        |
    then for users goes to selected routes
        |
    In userRoutes according to type of request apis are called 
    from usercontroller
        |
    userController are provided with db connection so operation executes

  Run only server.js file other files are linked to it


    