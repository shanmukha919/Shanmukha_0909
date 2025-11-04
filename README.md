# Portfolio Website

This is a personal portfolio website showcasing my skills, projects, and background. Below are the details of the project structure and how to set it up.

## Project Structure

```
portfolio-website/
├── index.html                # Main HTML file for the portfolio
├── styles/                   # Contains all CSS files
│   ├── main.css              # Main styles for the website
│   ├── components/           # Component-specific styles
│   │   ├── header.css        # Styles for the header component
│   │   ├── hero.css          # Styles for the hero section
│   │   ├── about.css         # Styles for the about section
│   │   ├── skills.css        # Styles for the skills section
│   │   ├── projects.css      # Styles for the projects section
│   │   ├── contact.css       # Styles for the contact section
│   │   └── footer.css        # Styles for the footer component
│   └── responsive.css        # Styles for responsive design
├── scripts/                  # Contains all JavaScript files
│   ├── main.js               # Main JavaScript file
│   ├── components/           # Component-specific scripts
│   │   ├── loader.js         # Loading animations
│   │   ├── theme.js          # Theme management (light/dark mode)
│   │   ├── navigation.js     # Navigation functionality
│   │   ├── animations.js      # Animation functions
│   │   └── form.js           # Form handling
│   └── utils.js              # Utility functions
├── assets/                   # Contains all assets
│   ├── images/               # Image files
│   │   ├── profile.jpg       # Profile image
│   │   ├── projects/         # Project images
│   │   │   ├── project1.jpg  # Image for project 1
│   │   │   ├── project2.jpg  # Image for project 2
│   │   │   └── project3.jpg  # Image for project 3
│   │   └── education/        # Educational images
│   │       ├── klu.jpeg      # Educational image 1
│   │       ├── nttf.jpeg     # Educational image 2
│   │       └── rbps.gif      # Educational GIF
│   └── documents/            # Document files
│       └── resume.pdf        # PDF resume
└── README.md                 # Project documentation
```

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   ```

2. **Navigate to the project directory**:
   ```
   cd portfolio-website
   ```

3. **Open `index.html` in your web browser** to view the portfolio.

4. **Customize the content**:
   - Update the `index.html` file with your personal information.
   - Modify the styles in the `styles` directory to match your design preferences.
   - Add your projects and images in the `assets/images/projects` directory.

5. **Deploy your portfolio**:
   - You can deploy your portfolio using platforms like GitHub Pages, Netlify, or Vercel.

## License

This project is open-source and available under the [MIT License](LICENSE).