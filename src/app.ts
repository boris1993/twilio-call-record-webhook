import express from 'express';
import { twiml } from 'twilio';

const app = express();

app.post('/record', (req, res) => {
    const voiceResponse = new twiml.VoiceResponse();
    
    voiceResponse.record({
        playBeep: false,
    });
    voiceResponse.hangup();

    res.type('text/xml');
    res.send(voiceResponse.toString());
});

app.listen(3000);
