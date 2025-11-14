const fs = require("fs")

const EventEmitter = require("events")
const emitter = new EventEmitter()

let latestFeedback = null

emitter.on("feedback-received", (data) => {
    fs.appendFileSync("logs.txt", `${data}\n`)
})

emitter.on("feedback-saved", (data) => {
    latestFeedback = data
    fs.appendFileSync("logs.txt", `mesaage : ${data.message}\n`)

})

fs.watch("logs.txt", () => {
    console.log("Logs is Updated !")

    global.clients.forEach(client => {
        client.write("data: logs updated\n\n")
        client.write("data: " + `name : ${latestFeedback.name}\n message : ${latestFeedback.message}\n Time : ${latestFeedback.time}` + "\n\n")
    });


})

module.exports = emitter