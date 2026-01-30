import { authenticateDB } from './DB/connection.db.js'
import { port } from '../config/config.service.js'
import { authRouter, noteRouter, userRouter } from './modules/index.js'
import { globalErrorHandling, NotFoundErrorException } from './common/utils/response/error.response.js'
import express from 'express'

async function bootstrap() {
    const app = express()

    //convert buffer data ...Body
    app.use(express.json())
    //DB authentication
    await authenticateDB()
    //application routing
    // application routing
// application routing
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>Sticky Notes App</title>

        <!-- Sticky Note Icon -->
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📑</text></svg>">

        <style>
          body {
            margin: 0;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: Arial;
            background: linear-gradient(to right, #ffecd2, #fcb69f);
          }

          h1 {
            color: #333;
            animation: fadeIn 2s ease-in-out;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        </style>
      </head>

      <body>
        <h1>Hello in Sticky Notes app 📑</h1>
      </body>
    </html>
  `);
});
// routes
    app.use('/users', authRouter)
    app.use('/users', userRouter)
    app.use('/notes',noteRouter)


    //invalid routing
    app.use('{/*dummy}', (req, res) => {
        return NotFoundErrorException('Invalid Application routing')
    })

    //error-handling
   app.use(globalErrorHandling);
    
    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}
export default bootstrap