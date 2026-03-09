# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview and customizable color palettes.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Interactive Color Wheel**: Visual color selection with an intuitive circular color picker
- **Dual Selection Modes**:
  - **Free Selection Mode**: Click or drag on the color wheel to freely choose colors
  - **Recommendation Mode**: Select a base color and get AI-powered harmonious color palette suggestions
- **Smart Color Harmonies**: Based on color theory (complementary, analogous, triadic, split-complementary, tetradic, monochromatic)
- **Custom Color Palettes**: Add up to 8 colors to create unique gradients
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Color Selection Features

### Color Wheel Interface
The new color wheel provides an intuitive way to select colors:
- **Visual Selection**: Click anywhere on the color wheel to pick a color
- **Drag Support**: Click and drag to continuously select colors
- **Saturation Control**: Distance from center controls color saturation
- **Real-time Preview**: Selected colors appear instantly on the gradient

### Selection Modes

#### 1. Free Selection Mode (自由选择)
- Manually select colors by clicking on the color wheel
- Each click adds a new color (up to 8 maximum)
- Perfect for creating custom color combinations

#### 2. Recommendation Mode (推荐选择)
- Select a base color on the wheel
- System automatically generates harmonious color palettes based on color theory:
  - **Complementary (互补色)**: Colors opposite on the color wheel for strong contrast
  - **Analogous (类似色)**: Adjacent colors for harmonious unity
  - **Triadic (三角色)**: Three colors equally spaced for balanced richness
  - **Split-Complementary (分裂互补色)**: Complementary with adjacent colors for softer contrast
  - **Tetradic (四角色)**: Four colors in a rectangle for vibrant variety
  - **Monochromatic (单色)**: Same hue with different saturation/lightness for elegance

## Getting Started

Read the documentation at https://opennext.js.org/cloudflare.

## Develop

Run the Next.js development server:

```bash
npm run dev
# or similar package manager command
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Preview

Preview the application locally on the Cloudflare runtime:

```bash
npm run preview
# or similar package manager command
```

## Deploy

Deploy the application to Cloudflare:

```bash
npm run deploy
# or similar package manager command
```

## Custom Domain

The deployed application is available at:

**gbg.nuclearrockstone.xyz**

Configure your DNS and Cloudflare settings accordingly (add the appropriate CNAME/A records and route the domain to your Cloudflare deployment).

## API Usage

Generate gradients programmatically using the REST API:

```
GET https://gbg.nuclearrockstone.xyz/api?colors=hex_FF0000&colors=hex_00FF00&width=800&height=600
```

### Parameters:
- `colors`: Hex colors with `hex_` prefix (e.g., `hex_FF0000` for red)
- `width`: Image width in pixels (100-2000)
- `height`: Image height in pixels (100-2000)

## Testing

Run the test suite to verify color recommendation algorithms:

```bash
npm test
```

Or run tests in watch mode during development:

```bash
npm run test:watch
```

### Color Algorithm Tests

The test suite includes comprehensive tests for:
- Hex to HSL color conversion
- HSL to Hex color conversion
- Color harmony generation (complementary, analogous, triadic, etc.)
- Contrast ratio calculations
- Color wheel position calculations

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page with color wheel
├── components/
│   ├── ui/                # UI components (Button, Input, Card)
│   └── ColorWheel.tsx     # Color wheel component with dual modes
├── hooks/
│   └── useGradientGenerator.tsx  # Gradient generation hook
├── lib/
│   ├── services/
│   │   └── gradientGenerator.ts  # SVG gradient generation
│   ├── __tests__/
│   │   └── colorRecommendation.test.ts  # Test suite
│   ├── colorRecommendation.ts    # Color theory algorithms
│   ├── constants.ts       # Color presets and constants
│   └── utils.ts           # Utility functions
```

## Color Theory Implementation

The color recommendation system is based on established color theory principles:

1. **HSL Color Space**: Used for intuitive color manipulation
2. **Color Harmonies**: Mathematical relationships on the color wheel
3. **Contrast Ratios**: WCAG-compliant luminance calculations
4. **Scoring Algorithm**: Evaluates color combinations for visual appeal

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## License

MIT License - feel free to use this project for personal or commercial purposes.
