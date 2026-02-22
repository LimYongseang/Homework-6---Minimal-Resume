const express = require('express')
const { engine } = require('express-handlebars')
const path = require('path')

const app = express()   
const PORT = 3000;

app.engine('handlebars', engine({
    defaultLayout: 'main',
    extname: '.handlebars',
    partialsDir: ['views/partials'],
    helpers: {
        section: function(name, options){
            if (!this._sections) this._sections = {};
            this._sections[name] = options.fn(this);
            return null;
        }
    }
}))

app.set('view engine', 'handlebars')
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    try {

        const context = {
            pageTitle: 'Resume',
            isHome: true,
            Name: 'Yongseang Lim',
            Phone: '0123 365 556',
            Email: 'yongseanglim@gmail.com',
            location: 'Phnom Penh, Cambodia',
            LinkedIn: 'Yongseang Lim'
        };
        
        // Render home.handlebars with the context data
        res.render('home', context);
    } catch (error) {
        console.error('Error rendering home page:', error);
        res.status(500).send('Error rendering page');
    }
});

app.get('/projects', (req, res) => {
    try {
        const context = {
            pageTitle: 'Projects',
            isProjects: true,
            Name: 'Yongseang Lim',
            Phone: '0123 365 556',
            Email: 'yongseanglim@gmail.com',
            location: 'Phnom Penh, Cambodia',
            LinkedIn: 'Yongseang Lim',
            projects: [
                { title: 'Resume Website', description: 'Built with Node.js, Express & Handlebars.', course: 'Back End Developement' },
                { title: 'Finance Website', description: 'Front End Finance application built with React.', course: 'Front End Developement' },
                { title: 'Weather Dashboard', description: 'Fetches live weather data from an API.', course: '',},
                
            ]
        };

        res.render('projects', context);
    } catch (error) {
        console.error('Error rendering projects page:', error);
        res.status(500).send('Error rendering page');
    }
});

app.use((req, res) => {
  res.status(404).render('home', {
    pageTitle: '404 - Page Not Found',
    instructor: 'N/A',
    courseCode: 'N/A',
    isActive: false,
    error404: true
  });
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   Handlebars Tutorial Server Running      ║
╠════════════════════════════════════════════╣
║   http://localhost:${PORT}                    ║
║                                            ║
║   Routes:                                  ║
║   - GET /           (Render Context)       ║
║   - GET /students   (Built-in Helpers)     ║
╚════════════════════════════════════════════╝
  `);
});