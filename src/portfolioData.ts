// Stores all of my portfolio content in one place.
// App.tsx reads from this file, so I can update my info without touching the layout.

// Describes what every project in my Work section needs.
export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  techList: string[];
}

// Describes what every resource in my Resources section needs.
export interface Resource {
  title: string;
  iconUrl: string;
  summary: string;
  link: string;
}

// My basic information for the top of the page.
export const basicInfo = {
  name: 'Paolo Miguel Divino',
  program: 'Full Stack Web Development',
  about:
    'I like building tools that I can use in my everyday life. I am an aspiring founder and I am currently looking for co-op positions.',
  githubUrl: 'https://github.com/pdivino',
  linkedinUrl: 'https://www.linkedin.com/in/paolodivino/',
};

// The projects I want to show in my Work section.
// Every project uses the UI Garden image for now. I will swap in real screenshots later.
export const projects: Project[] = [
  {
    title: "Paolo's UI Garden",
    description:
      'A reusable component library with automatic code checks before every commit and after every push.',
    imageUrl: '/ui-garden.svg',
    link: 'https://github.com/pdivino/coding-assignment13',
    techList: [
      'React',
      'TypeScript',
      'Storybook',
      'Styled Components',
      'Jest',
      'Docker',
      'GitHub Actions',
    ],
  },
  {
    title: 'NHL Project',
    description:
      'A data-driven Ruby on Rails app built around NHL hockey data for my Rails project.',
    imageUrl: '/ui-garden.svg',
    link: 'https://github.com/pdivino/nhl_project',
    techList: ['Ruby', 'Ruby on Rails', 'MySQL', 'HTML', 'CSS'],
  },
  {
    title: 'UnLicensed',
    description:
      'An ecommerce store for my own clothing brand, selling shirts, shorts, hoodies, pants, and socks.',
    imageUrl: '/ui-garden.svg',
    link: 'https://github.com/pdivino/UnLicensed',
    techList: ['Ruby', 'Ruby on Rails', 'MySQL', 'HTML', 'CSS'],
  },
  {
    title: 'Turning Points',
    description:
      'A Python data analysis tool and template for football and other sports.',
    imageUrl: '/ui-garden.svg',
    link: 'https://github.com/pdivino/Turning-Points',
    techList: ['Python', 'Data Analysis'],
  },
];

// The skills I have built throughout my program.
export const skills = {
  description:
    'Throughout my program, I have built front-end, back-end, and data projects, and I have learned how to test, check, and deploy my code.',
  languages: [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'React',
    'Python',
    'Flask',
    'Dash',
    'PHP',
    'Ruby',
    'Ruby on Rails',
    'SQL',
  ],
  tools: [
    'Git',
    'GitHub',
    'GitHub Actions',
    'VS Code',
    'Docker',
    'MySQL',
    'Storybook',
    'Jest',
    'ESLint',
    'Prettier',
    'Husky',
    'WSL Ubuntu',
  ],
};

// The websites I go back to the most when I am learning or stuck.
// The icons come from each website's own small logo (favicon).
export const resources: Resource[] = [
  {
    title: 'W3Schools',
    iconUrl: 'https://www.google.com/s2/favicons?domain=w3schools.com&sz=128',
    summary:
      'Short, beginner-friendly lessons and examples for HTML, CSS, JavaScript, SQL, and more.',
    link: 'https://www.w3schools.com/',
  },
  {
    title: 'Python Documentation',
    iconUrl: 'https://www.google.com/s2/favicons?domain=python.org&sz=128',
    summary:
      'The official guide to the Python language and its built-in tools.',
    link: 'https://docs.python.org/3/',
  },
  {
    title: 'Ruby on Rails Guides',
    iconUrl: 'https://www.google.com/s2/favicons?domain=rubyonrails.org&sz=128',
    summary:
      'The official Rails guides that walk through models, views, controllers, and more.',
    link: 'https://guides.rubyonrails.org/',
  },
  {
    title: 'React Documentation',
    iconUrl: 'https://www.google.com/s2/favicons?domain=react.dev&sz=128',
    summary:
      'The official React docs that explain components, props, and state with examples.',
    link: 'https://react.dev/',
  },
];

// My everyday developer setup.
// Each row in rows becomes one row in my Table component.
export const developerSetup = {
  description:
    'This is the setup I use every day to write, run, and test my code.',
  headers: ['Setting', 'My Setup'],
  rows: [
    ['VS Code theme', 'Dark 2026'],
    [
      'VS Code extensions',
      'Live Server, WSL, GitHub Copilot, DB Viewer, Jupyter, and the Extension Pack for Java',
    ],
    ['Terminal for React projects', 'PowerShell inside the VS Code terminal'],
    ['Terminal for Rails projects', 'Ubuntu (WSL) inside the VS Code terminal'],
    ['Preferred editor font', 'Consolas'],
  ],
};
