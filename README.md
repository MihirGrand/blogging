# Eleventy Blog Creator

A Next.js application for creating blog articles with a drag-and-drop editor and exporting them as a static Eleventy blog.

## Features

- **Drag & Drop Editor**: Build articles using various components:

  - One Column Container
  - Two Column Container
  - Title (H1-H6)
  - Paragraph
  - Image (with upload support)
  - Table
  - Custom HTML Code

- **Blog Management**:

  - Create and manage multiple blog posts
  - Add tags, dates, and excerpts to posts
  - Import/export project data
  - Local storage for data persistence

- **Eleventy Export**:
  - Generate a complete static Eleventy blog
  - Includes responsive design and search functionality
  - Support for custom PHP header/footer includes
  - Ready for static hosting deployment

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating Your First Blog

1. **Home Page**: Visit the home page and click "Start Creating Your Blog"
2. **Create a Post**: Click "New Post" to create your first article
3. **Add Content**:
   - Fill in the post title, tags, date, and excerpt
   - Drag components from the left sidebar to build your content
   - Click the edit button on components to customize them
4. **Save**: Click "Save" to persist your changes
5. **Settings**: Configure your blog title, description, author, and PHP includes

### Using the Editor

- **Drag Components**: Drag components from the toolbar to the canvas
- **Edit Components**: Click the edit icon to modify component content
- **Reorder**: Use the drag handle to reorder components
- **Duplicate**: Click the copy icon to duplicate components
- **Delete**: Click the trash icon to remove components

### Exporting Your Blog

1. Click "Export Blog" to download a complete Eleventy project
2. Extract the ZIP file
3. In the extracted folder, run:
   ```bash
   npm install
   npm run build
   ```
4. The generated blog will be in the `_site` directory
5. Deploy the `_site` folder to any static hosting service

### Project Management

- **Export Project**: Save your project data as a JSON file
- **Import Project**: Load a previously exported project
- **Post Manager**: View and manage all your blog posts

## File Structure

The exported Eleventy blog includes:

```
your-blog/
├── .eleventy.js          # Eleventy configuration
├── package.json          # Dependencies
├── src/
│   ├── _includes/        # Layout templates
│   │   ├── base.njk      # Base layout
│   │   ├── post.njk      # Post layout
│   │   ├── header.php    # Custom header (if provided)
│   │   └── footer.php    # Custom footer (if provided)
│   ├── index.njk         # Home page
│   └── your-posts.md     # Generated blog posts
├── assets/
│   └── style.css         # Styles
└── _site/                # Generated static files
```

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **@dnd-kit**: Drag and drop functionality
- **Lucide React**: Icons
- **Eleventy**: Static site generation
- **JSZip**: File compression for export

## Browser Support

- Modern browsers with ES2020+ support
- Chrome 80+, Firefox 72+, Safari 13.1+, Edge 80+

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

## Deployment Notes

The exported Eleventy blog is a static site that can be deployed to:

- Netlify
- Vercel
- GitHub Pages
- Any static web hosting service

Just upload the contents of the `_site` directory to your web server.

## PHP Integration

If you provide PHP header and footer files in the settings:

1. The files will be included in the exported blog
2. Make sure your hosting supports PHP
3. Rename the generated `.html` files to `.php` if needed
4. Update your web server configuration accordingly
