const express = require('express');
const axios = require('axios');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const app = express();
const port = 3000;

const SCRAPE_CREATORS_API_KEY = process.env.SCRAPE_CREATORS_API_KEY;

// Initialize the Gemini API client
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is not set in the environment variables.');
}
const ai = new GoogleGenAI({});

app.use(express.json({ limit: '10mb' })); // allow larger requests

// --- Routes ---

app.get('/', (req, res) => {
  res.send('Hello, World! This is the homepage.');
});

// Route to get tweets from Scrape Creators API
app.get('/getusers', async (req, res) => {
  const userHandle = req.query.handle;

  if (!userHandle) {
    return res.status(400).json({ error: 'User handle is required. Use ?handle=USERNAME' });
  }

  try {
    const { data } = await axios.get(
      `https://api.scrapecreators.com/v1/twitter/user-tweets?handle=${userHandle}&trim=true`,
      {
        headers: {
          'x-api-key': SCRAPE_CREATORS_API_KEY,
        },
      }
    );

    // Extract just an array of tweet texts (limit to 50)
    const tweets = data.tweets
      ?.map(tweet => tweet.legacy?.full_text)
      .filter(text => text)
      .slice(0, 50) || [];

    res.json({ tweets });
  } catch (error) {
    console.error('Error fetching tweets:', error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: 'Failed to retrieve tweets.',
      details: error.response?.data || error.message,
    });
  }
});

// --- New Route: Get a Gemini-generated tweet ---
app.post('/getgeminiresponse', async (req, res) => {
  const { tweets, topic } = req.body;

  if (!tweets || !Array.isArray(tweets)) {
    return res.status(400).json({ error: 'Request body must contain a "tweets" array.' });
  }

  if (tweets.length === 0) {
    return res.status(400).json({ error: 'No tweet text found to process.' });
  }

  let prompt = '';
  if (topic) {
    // Generate a tweet based on a specific topic
    prompt = `Given the following tweets, generate a single new tweet about the topic: "${topic}".\n\nTweets:\n${tweets.join('\n')}`;
  } else {
    // Generate a random tweet based on the provided tweets' style and content
    prompt = `Given the following tweets, generate a single new tweet that is similar in style and topic to the provided tweets. Do not simply copy one of the tweets. The new tweet should be a short, original thought.\n\nTweets:\n${tweets.join('\n')}`;
  }

  try {
    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const generatedTweet = result.text;
    res.json({ generatedTweet });
  } catch (error) {
    console.error('Error from Gemini API:', error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: 'Failed to generate tweet with Gemini.',
      details: error.response?.data || error.message,
    });
  }
});

// --- Start the server ---
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
