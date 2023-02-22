module.exports = plop => {
  plop.setHelper('upperCase', txt => txt.toUpperCase());

  plop.setGenerator('component', {
    description: 'Create a reusable component',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'What is your component name?',
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'src/components/{{pascalCase name}}/{{pascalCase name}}.tsx',
        templateFile: 'plop-templates/Component/Component.tsx.hbs',
      },
      {
        type: 'add',
        path:
          'src/components/{{pascalCase name}}/{{pascalCase name}}.stories.tsx',
        templateFile: 'plop-templates/Component/Component.stories.tsx.hbs',
      },
      {
        type: 'add',
        path: 'src/components/{{pascalCase name}}/{{pascalCase name}}.scss',
        templateFile: 'plop-templates/Component/Component.scss.hbs',
      },
      {
        type: 'append',
        path: 'src/design-tokens/tier-3-components/components.scss',
        template:
          "@import '../../components/{{pascalCase name}}/{{pascalCase name}}';",
      },
    ],
  });
  plop.setGenerator('recipe', {
    description: 'Create a recipe',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'What is your recipe name (e.g. GlobalHeader)?',
      },
    ],
    actions: [
      {
        type: 'add',
        path: '.storybook/recipes/{{pascalCase name}}/{{pascalCase name}}.tsx',
        templateFile: 'plop-templates/Recipe/Recipe.tsx.hbs',
      },
      {
        type: 'add',
        path:
          '.storybook/recipes/{{pascalCase name}}/{{pascalCase name}}.stories.tsx',
        templateFile: 'plop-templates/Recipe/Recipe.stories.tsx.hbs',
      },
      {
        type: 'add',
        path: '.storybook/recipes/{{pascalCase name}}/{{pascalCase name}}.scss',
        templateFile: 'plop-templates/Recipe/Recipe.scss.hbs',
      },
    ],
  });
  plop.setGenerator('page', {
    description: 'Create a page',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'What is your page name (e.g. Homepage)?',
      },
    ],
    actions: [
      {
        type: 'add',
        path: '.storybook/pages/{{pascalCase name}}/{{pascalCase name}}.tsx',
        templateFile: 'plop-templates/Page/Page.tsx.hbs',
      },
      {
        type: 'add',
        path:
          '.storybook/pages/{{pascalCase name}}/{{pascalCase name}}.stories.tsx',
        templateFile: 'plop-templates/Page/Page.stories.tsx.hbs',
      },
    ],
  });
};
