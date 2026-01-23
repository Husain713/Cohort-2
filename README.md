**Figma Style Design Tool**

A lightweight Figma-inspired design editor built using pure HTML, CSS, and Vanilla JavaScript, without using Canvas, SVG, or external libraries.

**Tech Stack**
HTML
CSS
JavaScript (Vanilla)

**Element Creation**

Rectangle
Text box
Circle
Line

Each element is represented as a simple <div> and stored as an object in a central JavaScript state.

**Selection**

Only one element can be selected at a time
Selected element shows:
Visible outline
Resize handles
Rotate handle (where applicable)
Clicking on empty canvas deselects the element

**Dragging**
Elements can be dragged using the mouse
Dragging is constrained within the canvas

**Resizing & Rotation**
Resize supported from four corner handles
Dynamic width & height update while resizing
Elements support rotation using a rotate handle
Rotation calculated using mouse angle

**Properties Panel**

Editable properties for selected element:
Width
Height
Background color
Text content (for text elements)
All changes update the element in real time.

**Keyboard Shortcuts**

Delete → remove selected element
Arrow keys → move element by 5px
Keyboard interactions work only when an element is selected

**Persistence (Save & Load)**
Layout is automatically saved to localStorage


**Export**

**Export as JSON**

Downloads internal layout data
Useful for backup or re-loading designs

**Export as HTML**
Generates a static HTML representation
Uses inline styles to visually match the canvas

**Run**

Open index.html in a browser — no setup required.

Built to demonstrate strong fundamentals in DOM manipulation, event handling, and interactive UI systems.
