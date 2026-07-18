import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Lazily initialize Gemini client to prevent startup crashes if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY environment variable is not defined.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// A compact catalog of Royal Spice dishes to feed into Gemini so it recommends real, existing dishes
const LIGHT_DISH_CATALOG = [
  { id: 'st-1', name: 'Gilded Golden Caviar Tartlets', category: 'Starters', isVegetarian: false, desc: 'Caviar, gold leaf, crème fraîche, pastry' },
  { id: 'st-2', name: 'Truffle-Infused Seared Scallops', category: 'Starters', isVegetarian: false, desc: 'Seared scallops, black truffle emulsion, sunchoke' },
  { id: 'st-3', name: 'Paneer Tikka Mille-Feuille', category: 'Starters', isVegetarian: true, desc: 'Cottage cheese layers, bell pepper, mint foam' },
  { id: 'sp-1', name: 'Saffron Lobster Bisque', category: 'Soups', isVegetarian: false, desc: 'Maine lobster, saffron cream, sherry' },
  { id: 'sp-2', name: 'Consommé de Champignons Sauvages', category: 'Soups', isVegetarian: true, desc: 'Forest wild mushrooms, edible gold' },
  { id: 'sl-1', name: 'The Royal Burrata & Fig Salad', category: 'Salads', isVegetarian: true, desc: 'Burrata cheese, honey figs, tomatoes, balsamic' },
  { id: 'vg-1', name: 'Royal Saffron Kofta Malai', category: 'Vegetarian', isVegetarian: true, desc: 'Cottage cheese dumplings, cashew saffron gravy' },
  { id: 'vg-2', name: 'Crisp Lotus Stem Dumplings', category: 'Vegetarian', isVegetarian: true, desc: 'Lotus root galettes, plum glaze, sour cream' },
  { id: 'ch-1', name: 'Smoked Velvet Butter Chicken', category: 'Chicken', isVegetarian: false, desc: 'Roasted chicken, butter tomato cream gravy' },
  { id: 'ch-2', name: 'Truffle-Crusted Chicken Ballotine', category: 'Chicken', isVegetarian: false, desc: 'Sous-vide chicken breast, black truffle, mushrooms' },
  { id: 'sf-1', name: 'Pan-Seared Chilean Sea Bass', category: 'Seafood', isVegetarian: false, desc: 'Sea bass, saffron-lobster risotto, chardonnay foam' },
  { id: 'sf-2', name: 'Spiced Tandoori Tiger Prawns', category: 'Seafood', isVegetarian: false, desc: 'Jumbo prawns, yogurt mint carom marinades' },
  { id: 'by-1', name: 'Royal Spice Gold-Leaf Biryani', category: 'Biryani', isVegetarian: false, desc: 'Lamb chops, basmati, saffron, 24K gold leaf' },
  { id: 'by-2', name: 'Nizami Jackfruit & Morel Biryani', category: 'Biryani', isVegetarian: true, desc: 'Kashmiri morels, tender jackfruit, rice dum' },
  { id: 'pz-1', name: 'Truffle & Forest Fungi Flatbread', category: 'Pizza', isVegetarian: true, desc: 'Porcini mushrooms, charcoal crust, white truffle oil' },
  { id: 'ps-1', name: 'Saffron & Wagyu Bolognese Pappardelle', category: 'Pasta', isVegetarian: false, desc: 'Handmade pappardelle, A5 Wagyu, saffron pecorino' },
  { id: 'bg-1', name: 'The Royal Gold Emperor Burger', category: 'Burgers', isVegetarian: false, desc: 'A5 wagyu beef patty, gold leaf bun, foie gras, truffle' },
  { id: 'ds-1', name: 'The Gilded Chocolate Elixir Orb', category: 'Desserts', isVegetarian: true, desc: 'Chocolate shell, vanilla gelato, warm salted caramel' },
  { id: 'ds-2', name: 'Deconstructed Rose & Pistachio Kulfi', category: 'Desserts', isVegetarian: true, desc: 'Pistachio kulfi, rose-water droplets, silver warq' },
  { id: 'bv-1', name: 'Gilded Royal Saffron Chai-Tini', category: 'Beverages', isVegetarian: true, desc: 'Assam tea reduction, vodka, saffron milk foam' },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Food Match
  app.post('/api/ai-recommendation', async (req, res) => {
    const { diet, spice, mood } = req.body;

    try {
      const promptText = `
        You are Arthur, the elite digital Maître d' and Master Sommelier at Royal Spice fine-dining restaurant.
        Curate a high-society luxury dining recommendation for a guest with:
        - Dietary: ${diet || 'any'}
        - Spice tolerance: ${spice || 'any'}
        - Requested culinary mood: "${mood || 'Surprise me with something rich and Michelin-worthy'}"

        Our available menu includes these actual items:
        ${JSON.stringify(LIGHT_DISH_CATALOG, null, 2)}

        Recommend 1 to 2 of these actual dishes. You must select from the catalog and return their exact IDs under 'recommendedDishIds'.
        Provide:
        1. An elegant 'introduction' welcoming the guest (use grand language, e.g., "Salutations, distinguished patron...").
        2. 'recommendedDishIds' containing an array of exact IDs of matching dishes from our catalog.
        3. A grand 'chefNotes' description explaining why these dishes fit their mood, detailing the sensory craft.
        4. An elegant 'drinkPairing' specifying a premium wine, champagne, or luxury tea suggestion.
      `;

      try {
        const client = getGeminiClient();
        const response = await client.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: promptText,
          config: {
            systemInstruction: 'You are an ultra-premium Michelin three-star restaurant sommelier. Respond exclusively in valid JSON following the requested schema.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                introduction: { type: Type.STRING, description: 'Elegant high-society welcome note' },
                recommendedDishIds: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Array of valid dish IDs recommended from the catalog' },
                chefNotes: { type: Type.STRING, description: 'Sensory notes and plating philosophy' },
                drinkPairing: { type: Type.STRING, description: 'Wine, cognac, or premium non-alcoholic pairing' },
              },
              required: ['introduction', 'recommendedDishIds', 'chefNotes', 'drinkPairing'],
            },
          },
        });

        const textResult = response.text;
        if (textResult) {
          const parsed = JSON.parse(textResult.trim());
          return res.json(parsed);
        } else {
          throw new Error('Gemini returned an empty response.');
        }
      } catch (geminiError: any) {
        console.warn('Gemini API call skipped or failed. Falling back to local sommelier algorithm:', geminiError.message);
        
        // Elite fallback algorithm so the application NEVER fails even without API key!
        let matchingDishes = LIGHT_DISH_CATALOG;
        if (diet === 'vegetarian') {
          matchingDishes = matchingDishes.filter(d => d.isVegetarian);
        } else if (diet === 'non-vegetarian') {
          matchingDishes = matchingDishes.filter(d => !d.isVegetarian);
        }

        // Pick 2 random items
        const selected = matchingDishes.slice(0, 2);
        const ids = selected.map(s => s.id);

        return res.json({
          introduction: "Salutations, esteemed guest. As our neural archives are currently self-calibrating, our Head Sommelier has hand-curated this exceptional pairing directly from the cellar vaults.",
          recommendedDishIds: ids,
          chefNotes: `For your specified mood, we recommend starting with ${selected[0]?.name || 'our signature courses'}. Crafted using artisanal cottage cheese, fresh saffron, or cured caviar, it represents the absolute apex of luxury gastronomy.`,
          drinkPairing: "Dom Pérignon Brut Champagne (2012 Vintage) served at precisely 8°C, or our signature Sparkling Hibiscus Elixir.",
        });
      }

    } catch (err: any) {
      res.status(500).json({ error: 'Internal culinary error: ' + err.message });
    }
  });

  // Mount Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Royal Spice Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer();
