import Groq from "groq-sdk/index.mjs";

const groq = new Groq({apiKey: process.env.GROQ_API_KEY})

async function main(){

    const completion = await groq.chat.completions.create({
        model:'llama-3.3-70b-versatile',
        response_format:{
            "type":"json_object"
        },
        messages:[
            {
                role:"system",
                content:`
                You are a weather reporter. Your task is to give the weather report.
                You must return the result in valid JSON structure only.
                Example: {"weather":"", "precipitation":"", "humidity":"", "current_temperature":"", "summary":""}
                `
            },
            {
                role:"user",
                content:"Hi, what is the weather in BEML Layout, Bangalore?"
            },
        ]
    })

    console.log(JSON.parse(completion.choices[0].message.content))
}

main()