# Design Guidelines: Wooden Chess Board Web Application

## Design Approach
**Reference-Based Approach** - Drawing inspiration from premium chess platforms (Chess.com, Lichess.org) with emphasis on classic wooden aesthetics and readability.

### Core Design Principles
- Timeless wooden elegance with modern web polish
- Clear visual hierarchy prioritizing the board and pieces
- Warm, inviting color palette suggesting quality craftsmanship
- Tactile visual feedback for all interactions

## Color Palette

### Light Mode (Primary)
- **Light Wood Squares**: 35 45% 88% (warm cream)
- **Dark Wood Squares**: 25 35% 45% (rich walnut)
- **Board Border/Frame**: 25 40% 25% (dark mahogany)
- **Background**: 30 20% 95% (soft linen)
- **Piece Shadows**: 0 0% 0% at 20% opacity

### Dark Mode
- **Light Wood Squares**: 35 25% 35% (muted tan)
- **Dark Wood Squares**: 25 30% 20% (deep brown)
- **Board Border/Frame**: 20 35% 12% (ebony)
- **Background**: 25 15% 10% (charcoal)
- **Piece Shadows**: 0 0% 0% at 40% opacity

### Interaction Colors
- **Selected Square**: 45 85% 60% (golden amber highlight)
- **Valid Move Indicator**: 140 45% 55% (sage green dot)
- **Last Move Highlight**: 200 60% 70% at 30% opacity (soft blue tint)

## Typography
- **Primary Font**: 'Cinzel' (Google Fonts) - for elegant headers/labels
- **Secondary Font**: 'Inter' (Google Fonts) - for UI text
- **Piece Labels (if needed)**: System font stack for clarity

### Font Hierarchy
- Board labels (A-H, 1-8): 14px, medium weight, subtle opacity (60%)
- Move notation: 16px, regular weight
- Game status: 20px, semi-bold

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 4, 8, 16** for consistent rhythm
- Small gaps (piece indicators): p-2
- Standard spacing (board margins): p-4, m-4
- Large spacing (container padding): p-8
- Extra-large (section separation): p-16

### Board Dimensions
- Maximum board size: 640px × 640px (optimal for most screens)
- Responsive breakpoints: Scale down proportionally on mobile
- Maintain perfect square ratio at all sizes
- Board frame: 24px border with beveled appearance

### Container Strategy
```
Desktop: max-w-4xl centered container
Tablet: max-w-2xl with appropriate padding
Mobile: Full width with minimal side margins (p-4)
```

## Component Library

### A. Chess Board
- **Square Size**: Calculated as (board-width / 8) dynamically
- **Border Style**: Inset shadow creating depth, subtle gradient on frame
- **Coordinate Labels**: Positioned outside board, algebraic notation (a-h, 1-8)
- **Texture**: Subtle wood grain patterns using CSS gradients/filters

### B. Chess Pieces
- **Visual Style**: High-quality SVG icons from chess icon libraries (Chess.js compatible sets)
- **Size**: 70-80% of square size for visual balance
- **Shadow**: Soft drop shadow (0 2px 4px rgba(0,0,0,0.3))
- **Colors**: 
  - White pieces: 0 0% 95% with subtle gradient
  - Black pieces: 0 0% 15% with subtle gradient

### C. Interaction States
- **Hover**: Subtle scale (1.05) and shadow enhancement
- **Selected**: Golden glow (box-shadow with amber color)
- **Dragging**: Opacity 0.8, elevated shadow, cursor: grabbing
- **Valid Moves**: Small circular indicators (8-12px diameter) centered on squares

### D. Board Controls (Future-ready)
- Clean button group below board for game controls
- Wooden button aesthetic with raised appearance
- Icons for: Reset, Undo, Settings
- Consistent spacing (gap-4) between controls

## Animations

### Movement Animations (Minimal & Purposeful)
- Piece movement: Smooth transform transition (300ms cubic-bezier)
- Selection highlight: Subtle fade-in (200ms)
- Invalid move: Quick shake animation (200ms)
- Capture animation: Piece fade-out with slight scale-down (250ms)

**No excessive animations** - maintain focus on gameplay clarity

## Responsive Design

### Desktop (≥1024px)
- Board: 640px × 640px
- Full coordinate labels visible
- Captured pieces displayed beside board

### Tablet (768px - 1023px)
- Board: 512px × 512px
- Coordinate labels maintained
- Compact layout

### Mobile (<768px)
- Board: calc(100vw - 32px) up to 480px
- Simplified coordinate display
- Touch-optimized piece size (minimum 48px tap target)

## Accessibility Features
- High contrast mode option (increased piece/square contrast)
- Keyboard navigation support structure (arrow keys for piece selection)
- Clear focus indicators with 2px outline
- Screen reader labels for piece positions (aria-labels)
- Reduced motion preference support (disable animations)

## Visual Enhancements
- Subtle wood grain texture overlay on squares (15% opacity)
- Piece shadows cast toward bottom-right (consistent light source)
- Board frame with inner shadow for depth
- Checkered pattern rendered with perfect alternation
- 3D bevel effect on board border suggesting hand-crafted quality

## Images
No hero images required - this is a functional application. However:
- **Piece Graphics**: Use professional SVG chess piece sets (recommendation: import from chess-piece libraries or use Unicode chess symbols styled with CSS)
- **Wood Textures**: Subtle background texture patterns for authenticity (if needed, low-opacity overlay)

---

**Key Quality Standards**: Precise 8×8 grid alignment, consistent wooden aesthetic throughout, smooth interactions that feel tactile and satisfying, professional polish matching premium chess platforms.