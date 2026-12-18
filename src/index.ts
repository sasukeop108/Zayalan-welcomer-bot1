/* Copyrights reserved by Sivasankar 2026. Made for the event advent.hackclub.com :DD*/

import { App } from "@slack/bolt";
import { config } from "dotenv";

 config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
app.event('member_joined_channel',async ({event, say}) => {
if (event.channel === process.env.CHANNEL_ID){
await say(`Hey!:yayayayayay: Welcome to my channel <@${event.user}>. Have a good day :thanks: hehehehehehehehheh`)
}
});
app.message('hardware', async({ message , say }) =>{
    if (
        message.subtype == undefined ||
        message.subtype == 'bot_message'||
        message.subtype == 'thread_broadcast' 
    ) { await say(`Ohh :fear: :fear-cat:`);

    }
})

await app.start(process.env.PORT || 3000);

app.command('/meow-zayalan', async ({ command , ack ,respond})=>{
 await ack();   
 await respond({
     response_type: "in_channel",
     text: `${command.text} <@U0A6JBTFEB0> Yoo come meow gangg someone is wanting you to meow heree nyaaaa`,
 });
}

)
app.logger.info('Your slack bot is running!');
})();