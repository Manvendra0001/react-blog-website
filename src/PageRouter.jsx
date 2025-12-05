import React from 'react';
import { useBlog } from '../context/BlogContext';
import BlogForm from './BlogForm';
import BlogList from './BlogList';

const PageRouter = () => {
  const { currentPage } = useBlog();

  switch (currentPage) {
    case 'create':
      return <BlogForm />;
    case 'home':
    default:
      return <BlogList />;
  }
};

export default PageRouter;
```

---

## **Folder Structure:**
```
react-blog-website/
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   ├── BlogCard.jsx
│   │   ├── BlogDetail.jsx
│   │   ├── BlogForm.jsx
│   │   ├── BlogList.jsx
│   │   ├── Navigation.jsx
│   │   └── PageRouter.jsx
│   ├── context/
│   │   └── BlogContext.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js