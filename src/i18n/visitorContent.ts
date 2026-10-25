import type { Language } from './translations';

export const newsTranslations: Record<string, Partial<Record<Language, { title: string; content: string }>>> = {
  '1': {
    en: {
      title: 'New IoT technology for African agriculture',
      content: `AgroviaTech is deploying smart sensors to monitor soil moisture in real time. This innovation helps farmers optimize irrigation and save up to 30% of water.

Installed directly in fields, the sensors transmit data every hour via satellite connection. Farmers receive alerts on their mobile phones when moisture reaches a critical threshold.

This technology has already been successfully tested on more than 50 farms in Senegal and Mali, with impressive results: yields increased by 25% and water consumption decreased by 40%.`,
    },
  },
  '2': {
    en: {
      title: 'Tips: Prepare your land for the rainy season',
      content: `As the rainy season approaches, discover our best practices for preparing your fields:

1. **Soil analysis**: Have your soil tested to understand its composition and nutrient needs.

2. **Seed selection**: Choose varieties suited to your region and resistant to local diseases.

3. **Conservation techniques**: Set up rainwater collection systems for irrigation.

4. **Planning**: Create a planting schedule based on weather forecasts.

Our agronomy experts are available to guide you at every step.`,
    },
  },
  '3': {
    en: {
      title: 'Training: Organic farming techniques',
      content: `Join our next workshop on organic farming!

**Training program:**
- Day 1: Principles of organic farming
- Day 2: Natural pest management
- Day 3: Composting and natural fertilization
- Day 4: Marketing organic products

**Dates**: December 15–18, 2024
**Location**: AgroviaTech Training Center, Dakar
**Cost**: Free for registered farmers

Places are limited to 30 participants. Register now!`,
    },
  },
};
