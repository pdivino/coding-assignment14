# Paolo Miguel Divino – Portfolio (Assignment 14)

This is my portfolio website. It shows the projects, skills, resources, and developer setup from my Full Stack Web Development program. I built it with my own UI component library from Assignments 12 and 13.

GitHub repo: https://github.com/pdivino/coding-assignment14

## What you need

- Node.js
- Git
- Docker Desktop (it needs to be running)

## How to run it on localhost:5575

1. Clone the repo and go into the folder:

```bash
git clone https://github.com/pdivino/coding-assignment14.git
cd coding-assignment14
```

2. Build the Docker image:

```bash
docker build -t divino_paolo_coding_assignment14 .
```

3. Start the container:

```bash
docker run -d -p 5575:5575 --name divino_paolo_coding_assignment14 divino_paolo_coding_assignment14
```

4. Open http://localhost:5575 in your browser.

## Docker setup

- The container is named `divino_paolo_coding_assignment14`.
- The site files are stored in `/divino_paolo_final_site` inside the container.
- The first stage uses Node.js to create the production build of the Create React App.
- The second stage uses Nginx to host the site on port 5575.

## What is on the site

- **Basic information:** my name, program, a short about me, and links to my GitHub and LinkedIn.
- **Work:** my projects, each with a title, description, image, link, and tech list.
- **Skills:** a short description, plus the languages, frameworks, and tools I have used.
- **Resources:** the websites that helped me most, each with a title, icon, summary, and link.
- **Developer Setup:** my VS Code setup, terminal setup, and preferred editor font.

## How the site is built

- All of my content (projects, skills, resources, and setup) is stored in `src/portfolioData.ts`.
- `src/App.tsx` reads that content and displays it using my own components: `HeroImage`, `Card`, `Label`, `Text`, `Img`, and `Table`.
- To add a new project, I only need to add it to the list in `portfolioData.ts`. The page builds a new box for it automatically.

## Code quality checks (from Assignment 13)

The project still has all the checks from Assignment 13:

- **Husky** runs Prettier, ESLint, and my tests before every commit. If any check fails, the commit is stopped.
- **GitHub Actions** runs the same checks and a production build every time I push.

While building this site, Husky stopped one of my commits because two files were not formatted correctly. I ran `npm run format`, and then the commit went through.