# Design Guidelines: Solana Wallet Transfer Website

## Design Approach
**Utility-Focused Crypto Application** inspired by modern DeFi platforms like Phantom, Uniswap, and MetaMask. Emphasis on clarity, trust, and functional design with the specified black and purple aesthetic.

## Core Design Principles
- Clean, minimal interface that prioritizes transaction security and clarity
- High contrast for critical information (wallet status, amounts, addresses)
- Trustworthy, professional appearance for financial transactions
- Clear visual feedback for wallet connection states and transaction progress

## Color System (User-Specified)
**Primary Palette:**
- Background: Deep black (#0a0a0a to #1a1a1a)
- Purple accents: Rich purple (#8b5cf6 to #a78bfa) for primary actions and highlights
- Purple gradients for emphasis on key CTAs and status indicators

**Functional Colors:**
- Success states: Emerald green
- Warning states: Amber
- Error states: Red
- Neutral text: White/gray scales for hierarchy

## Typography
**Font Selection:** Inter or Space Grotesk via Google Fonts
- Headings: 700-800 weight, crisp and modern
- Body: 400-500 weight for readability
- Monospace: For wallet addresses and transaction hashes (Roboto Mono or JetBrains Mono)

**Hierarchy:**
- Page titles: text-3xl to text-4xl
- Section headers: text-xl to text-2xl
- Input labels: text-sm font-medium
- Body text: text-base
- Wallet addresses/amounts: text-sm to text-base monospace

## Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8 (p-4, m-6, gap-8, etc.)

**Container Strategy:**
- Maximum width: max-w-2xl for transfer form (centered, focused experience)
- Navigation: Full-width with inner max-w-7xl container
- Card-based layout for transaction interface
- Generous padding around interactive elements for touch/click targets

## Navigation Bar
- Full-width, fixed or sticky positioning
- Height: h-16 to h-20
- Inner container: max-w-7xl mx-auto px-6
- Logo/brand "Cosmo" on left
- Navigation links centered or right-aligned
- Wallet connection status indicator (if applicable)
- Glass-morphism effect with backdrop blur on dark background
- Purple accent line or glow on active page

## Transfer Page Layout

**Wallet Connection Section:**
- Prominent "Connect Phantom Wallet" button when disconnected
- Purple gradient background with glow effect
- Icon + text layout
- Connected state shows: wallet address (truncated), connection status indicator, disconnect option
- Visual distinction between connected/disconnected states (purple glow when connected)

**Transfer Form Card:**
- Centered card layout with glass-morphism effect
- Background: Semi-transparent dark with border
- Border: 1px purple accent with subtle glow
- Padding: p-8 to p-12
- Rounded corners: rounded-2xl

**Form Elements:**
1. **SOL Amount Input:**
   - Large, prominent input field
   - Label: "Amount to Send"
   - Input styling: Dark background, purple focus ring
   - Live USD conversion display directly below (text-sm, muted color)
   - Format: "≈ $X,XXX.XX USD" with purple dollar sign

2. **Recipient Address Input:**
   - Full-width text input
   - Label: "Recipient Address"
   - Monospace font for address entry
   - Validation indicator (checkmark when valid format)
   - Paste button helper

3. **Transfer Button:**
   - Full-width or prominent centered placement
   - Background: Purple gradient with glow effect
   - Height: h-12 to h-14 for easy interaction
   - Text: "Transfer SOL" with arrow icon
   - Disabled state when form incomplete (grayed out)
   - Loading state with spinner during transaction

**Transaction Feedback:**
- Toast notifications for success/error states
- Transaction hash display with copy button
- Progress indicators during blockchain confirmation
- Success animation with purple confetti or glow effect

## Cosmo Page
Since specific content wasn't provided, design as a landing/intro page:
- Hero section with purple gradient background
- Brief explanation of the platform
- Feature highlights in card grid (2-3 columns)
- CTA to navigate to Transfer page
- Testimonial or security badges section

## Component Library

**Buttons:**
- Primary: Purple gradient background, white text, rounded-lg, px-6 py-3
- Secondary: Purple border, purple text, transparent background
- Ghost: Purple text, no background, hover state with subtle background
- Icon buttons: Square or circular with purple hover state

**Input Fields:**
- Dark background (#1a1a1a to #2a2a2a)
- Purple focus ring (ring-purple-500)
- Rounded corners: rounded-lg
- Padding: px-4 py-3
- Label above input, helper text below
- Error states with red border and message

**Cards:**
- Background: rgba(26, 26, 26, 0.8) with backdrop blur
- Border: 1px purple with reduced opacity
- Shadow: Purple glow on hover
- Rounded: rounded-2xl
- Padding: p-6 to p-8

**Icons:**
- Use Heroicons via CDN
- Size: 20px to 24px for UI elements
- Wallet icon, arrow icons, copy icons, check/error icons
- Purple color for active/selected states

## Interactions & Animations
**Minimal, purposeful animations:**
- Smooth transitions on wallet connection state change (0.3s ease)
- Button hover: Slight scale transform (scale-105) and brightness increase
- Input focus: Smooth ring appearance
- Success states: Subtle pulse or glow effect
- Loading states: Spinner or progress indicator
- NO distracting scroll animations or unnecessary motion

## Images
**No large hero images required** for this utility application. Focus on clean UI with:
- Phantom wallet logo/icon where relevant
- Solana logo as brand element
- Optional: Abstract purple gradient backgrounds for decorative purposes
- Icons for all interactive elements and status indicators

## Accessibility
- High contrast ratios for all text on dark backgrounds
- Keyboard navigation for all interactive elements
- Clear focus indicators (purple ring)
- ARIA labels for wallet status and transaction states
- Screen reader friendly wallet address truncation
- Clear error messages for validation

## Responsive Design
- Mobile-first approach
- Transfer form: Full-width on mobile, max-w-2xl centered on desktop
- Navigation: Hamburger menu on mobile if needed
- Touch-friendly button sizes (minimum 44px height)
- Stacked layout on mobile, side-by-side where appropriate on desktop