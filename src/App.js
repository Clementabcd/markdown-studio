import React, { useState, useEffect, useRef } from 'react';
import { Copy, Download, Eye, Code, FileText, Settings, Maximize2, Sun, Moon } from 'lucide-react';

const MarkdownToHtmlConverter = () => {
  const [markdown, setMarkdown] = useState(`# Guide du Développeur Moderne

## Introduction

Bienvenue dans l'écosystème du **développement web moderne**. Ce guide couvre les *meilleures pratiques* et les outils essentiels.

### Configuration d'un projet React

\`\`\`bash
npx create-react-app mon-app
cd mon-app
npm install tailwindcss
npm start
\`\`\`

### Component React fonctionnel

\`\`\`jsx
import React, { useState, useEffect } from 'react';

const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) return <div className="spinner">Chargement...</div>;

  return (
    <div className="user-profile">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
};

export default UserProfile;
\`\`\`

### API REST avec Node.js

\`\`\`javascript
const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log('Serveur démarré sur le port 3000');
});
\`\`\`

### Algorithme de tri rapide en Python

\`\`\`python
def quicksort(arr):
    """
    Implémentation de l'algorithme de tri rapide (quicksort)
    Complexité: O(n log n) en moyenne, O(n²) au pire cas
    """
    if len(arr) <= 1:
        return arr
    
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    
    return quicksort(left) + middle + quicksort(right)

# Exemple d'utilisation
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_numbers = quicksort(numbers)
print(f"Tableau trié: {sorted_numbers}")
\`\`\`

## Checklist de projet

- [x] Configuration de l'environnement
- [x] Structure des dossiers
- [x] Configuration ESLint/Prettier
- [ ] Tests unitaires
- [ ] Documentation
- [ ] Déploiement CI/CD

## Ressources importantes

> "Le code propre n'est pas écrit en suivant un ensemble de règles. Vous ne devenez pas un artisan du logiciel en apprenant une liste de heuristiques. Le professionnalisme et l'artisanat viennent de valeurs qui conduisent à des disciplines qui conduisent aux habitudes."
> 
> — Robert C. Martin

### Tableau comparatif des frameworks

| Framework | Performance | Courbe d'apprentissage | Communauté | Écosystème |
|-----------|-------------|------------------------|------------|------------|
| **React** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Vue.js** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Angular** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Svelte** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |

### Liens utiles

- [Documentation React](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

*Dernière mise à jour: Août 2025*`);
  
  const [activeTab, setActiveTab] = useState('preview');
  const [htmlOutput, setHtmlOutput] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const textareaRef = useRef(null);

  // Fonction pour la coloration syntaxique avancée
  const highlightCode = (code, language) => {
    const patterns = {
      javascript: {
        keywords: /\b(const|let|var|function|class|if|else|for|while|do|switch|case|break|continue|return|try|catch|finally|throw|async|await|import|export|default|from)\b/g,
        strings: /(["'`])(?:(?!\1)[^\\]|\\.)*/g,
        comments: /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm,
        numbers: /\b\d+(?:\.\d+)?\b/g,
        functions: /\b(\w+)(?=\()/g,
        properties: /\.(\w+)/g
      },
      python: {
        keywords: /\b(def|class|if|elif|else|for|while|in|try|except|finally|with|as|import|from|return|yield|lambda|and|or|not|is|True|False|None)\b/g,
        strings: /(["'])(?:(?!\1)[^\\]|\\.)*/g,
        comments: /#.*$/gm,
        numbers: /\b\d+(?:\.\d+)?\b/g,
        functions: /\bdef\s+(\w+)/g,
        decorators: /@\w+/g
      },
      jsx: {
        keywords: /\b(const|let|var|function|class|if|else|for|while|do|switch|case|break|continue|return|try|catch|finally|throw|async|await|import|export|default|from)\b/g,
        strings: /(["'`])(?:(?!\1)[^\\]|\\.)*/g,
        comments: /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm,
        numbers: /\b\d+(?:\.\d+)?\b/g,
        jsxTags: /<\/?[A-Z][a-zA-Z0-9]*(?:\s[^>]*)?\/?>/g,
        jsxProps: /(\w+)=/g
      },
      bash: {
        keywords: /\b(cd|ls|mkdir|rm|cp|mv|chmod|chown|sudo|npm|npx|git|curl|wget)\b/g,
        strings: /(["'])(?:(?!\1)[^\\]|\\.)*/g,
        comments: /#.*$/gm,
        flags: /--?\w+/g
      }
    };

    const lang = patterns[language] || patterns.javascript;
    let highlighted = code;
    
    // Échapper le HTML
    highlighted = highlighted.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    
    // Appliquer la coloration
    highlighted = highlighted.replace(lang.keywords, '<span class="text-purple-400 font-medium">$&</span>');
    highlighted = highlighted.replace(lang.strings, '<span class="text-green-400">$&</span>');
    highlighted = highlighted.replace(lang.comments, '<span class="text-gray-500 italic">$&</span>');
    highlighted = highlighted.replace(lang.numbers, '<span class="text-orange-400">$&</span>');
    
    if (lang.functions) {
      highlighted = highlighted.replace(lang.functions, '<span class="text-blue-400">$1</span>');
    }
    if (lang.properties) {
      highlighted = highlighted.replace(lang.properties, '.<span class="text-cyan-400">$1</span>');
    }
    if (lang.jsxTags) {
      highlighted = highlighted.replace(lang.jsxTags, '<span class="text-red-400">$&</span>');
    }
    if (lang.jsxProps) {
      highlighted = highlighted.replace(lang.jsxProps, '<span class="text-yellow-400">$1</span>=');
    }
    if (lang.decorators) {
      highlighted = highlighted.replace(lang.decorators, '<span class="text-pink-400">$&</span>');
    }
    if (lang.flags) {
      highlighted = highlighted.replace(lang.flags, '<span class="text-cyan-400">$&</span>');
    }
    
    return highlighted;
  };

  // Parser Markdown amélioré
  const parseMarkdown = (md) => {
    let html = md;
    let codeBlocks = [];
    
    // Extraire et traiter les blocs de code
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, language, code) => {
      const blockId = `__CODE_BLOCK_${codeBlocks.length}__`;
      const trimmedCode = code.trim();
      const highlighted = highlightCode(trimmedCode, language || 'text');
      
      codeBlocks.push(`
        <div class="not-prose my-6 overflow-hidden rounded-xl border border-gray-200 bg-gray-900 shadow-lg">
          <div class="flex items-center justify-between bg-gray-800 px-4 py-3">
            <div class="flex items-center space-x-2">
              <div class="flex space-x-1">
                <div class="h-3 w-3 rounded-full bg-red-500"></div>
                <div class="h-3 w-3 rounded-full bg-yellow-500"></div>
                <div class="h-3 w-3 rounded-full bg-green-500"></div>
              </div>
              <span class="ml-2 text-sm font-medium text-gray-300">${language || 'text'}</span>
            </div>
            <button 
              onclick="copyCode(\`${trimmedCode.replace(/`/g, '\\`')}\`)"
              class="flex items-center space-x-1 rounded bg-gray-700 px-2 py-1 text-xs text-gray-300 transition-colors hover:bg-gray-600 hover:text-white"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
              </svg>
              <span>Copier</span>
            </button>
          </div>
          <pre class="overflow-x-auto p-4 text-sm leading-relaxed"><code class="text-gray-100">${highlighted}</code></pre>
        </div>
      `);
      return blockId;
    });

    // Code inline
    html = html.replace(/`([^`\n]+)`/g, '<code class="mx-1 rounded-md bg-gray-100 px-2 py-0.5 text-sm font-mono text-gray-800">$1</code>');

    // Titres avec ancres
    html = html.replace(/^# (.*$)/gim, '<h1 class="mb-8 mt-10 border-b border-gray-200 pb-4 text-4xl font-bold tracking-tight text-gray-900 first:mt-0">$1</h1>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="mb-6 mt-8 text-2xl font-semibold tracking-tight text-gray-900">$1</h2>');
    html = html.replace(/^### (.*$)/gim, '<h3 class="mb-4 mt-6 text-xl font-semibold text-gray-800">$1</h3>');
    html = html.replace(/^#### (.*$)/gim, '<h4 class="mb-3 mt-5 text-lg font-medium text-gray-800">$1</h4>');

    // Styles de texte
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>');
    html = html.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, '<em class="italic text-gray-700">$1</em>');

    // Liens avec icône externe pour les liens externes
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, text, url) => {
      const isExternal = url.startsWith('http');
      return `<a href="${url}" class="font-medium text-blue-600 underline decoration-blue-300 decoration-2 underline-offset-2 transition-colors hover:text-blue-800 hover:decoration-blue-500" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}>${text}${isExternal ? ' ↗' : ''}</a>`;
    });

    // Citations stylisées
    html = html.replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-blue-400 bg-blue-50 pl-6 py-4 my-6 italic text-gray-700">$1</blockquote>');

    // Tableaux améliorés
    let inTable = false;
    let tableRows = [];
    
    html = html.split('\n').map(line => {
      if (line.includes('|') && line.trim().length > 0) {
        if (!inTable) {
          inTable = true;
          tableRows = [];
        }
        
        if (line.includes('---')) {
          return ''; // Ignorer la ligne de séparation
        }
        
        const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);
        const isFirstRow = tableRows.length === 0;
        
        if (isFirstRow) {
          const headerCells = cells.map(cell => `<th class="border-b border-gray-300 bg-gray-50 px-4 py-3 text-left text-sm font-semibold text-gray-900">${cell}</th>`).join('');
          tableRows.push(`<tr>${headerCells}</tr>`);
        } else {
          const dataCells = cells.map(cell => `<td class="border-b border-gray-200 px-4 py-3 text-sm text-gray-700">${cell}</td>`).join('');
          tableRows.push(`<tr class="hover:bg-gray-50">${dataCells}</tr>`);
        }
        
        return '__TABLE_ROW__';
      } else if (inTable) {
        inTable = false;
        const table = `<div class="my-6 overflow-hidden rounded-lg border border-gray-200 shadow-sm"><table class="min-w-full divide-y divide-gray-200"><thead>${tableRows[0]}</thead><tbody class="divide-y divide-gray-200 bg-white">${tableRows.slice(1).join('')}</tbody></table></div>`;
        tableRows = [];
        return table + '\n' + line;
      }
      
      return line;
    }).join('\n');

    // Nettoyer les marqueurs de table
    html = html.replace(/__TABLE_ROW__\n?/g, '');

    // Cases à cocher
    html = html.replace(/^- \[x\] (.*$)/gim, '<div class="flex items-center space-x-2 my-1"><input type="checkbox" checked disabled class="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600"><span class="text-gray-500 line-through">$1</span></div>');
    html = html.replace(/^- \[ \] (.*$)/gim, '<div class="flex items-center space-x-2 my-1"><input type="checkbox" disabled class="h-4 w-4 rounded border-gray-300 text-blue-600"><span class="text-gray-700">$1</span></div>');

    // Listes à puces
    html = html.replace(/^\* (.*$)/gim, '<li class="my-1 text-gray-700">$1</li>');
    html = html.replace(/(<li.*?<\/li>)/s, '<ul class="my-4 ml-6 list-disc space-y-1">$1</ul>');

    // Séparateurs horizontaux
    html = html.replace(/^---$/gim, '<hr class="my-8 border-t border-gray-300">');

    // Paragraphes avec espacement optimal
    html = html.split('\n\n').map(paragraph => {
      paragraph = paragraph.trim();
      if (paragraph && 
          !paragraph.startsWith('<') && 
          !paragraph.includes('__CODE_BLOCK_') &&
          !paragraph.includes('__TABLE_ROW__')) {
        return `<p class="my-4 leading-7 text-gray-700">${paragraph}</p>`;
      }
      return paragraph;
    }).join('\n\n');

    // Remettre les blocs de code
    codeBlocks.forEach((block, index) => {
      html = html.replace(`__CODE_BLOCK_${index}__`, block);
    });

    return html;
  };

  // HTML complet pour export
  const generateFullHtml = (content) => {
    return `<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document - Généré depuis Markdown</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <style>
        * { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        code, pre { font-family: 'JetBrains Mono', Monaco, 'Cascadia Code', monospace !important; }
        .not-prose * { margin: 0 !important; }
    </style>
</head>
<body class="bg-gray-50 text-gray-900 antialiased">
    <div class="mx-auto max-w-4xl px-6 py-12">
        <article class="prose prose-lg prose-gray mx-auto max-w-none bg-white px-8 py-12 shadow-sm rounded-xl border border-gray-100">
            ${content}
        </article>
    </div>
    
    <script>
        function copyCode(code) {
            navigator.clipboard.writeText(code).then(() => {
                // Animation de succès
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300';
                notification.textContent = '✓ Code copié!';
                document.body.appendChild(notification);
                setTimeout(() => {
                    notification.style.opacity = '0';
                    setTimeout(() => document.body.removeChild(notification), 300);
                }, 2000);
            });
        }
    </script>
</body>
</html>`;
  };

  useEffect(() => {
    const parsedHtml = parseMarkdown(markdown);
    setHtmlOutput(parsedHtml);
  }, [markdown]);

  const downloadHtml = () => {
    const fullHtml = generateFullHtml(htmlOutput);
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyHtml = () => {
    navigator.clipboard.writeText(generateFullHtml(htmlOutput)).then(() => {
      // Animation de succès
      const btn = document.activeElement;
      const original = btn.innerHTML;
      btn.innerHTML = '✓ Copié!';
      btn.className = btn.className.replace('bg-emerald-600', 'bg-green-600');
      setTimeout(() => {
        btn.innerHTML = original;
        btn.className = btn.className.replace('bg-green-600', 'bg-emerald-600');
      }, 2000);
    });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className={`border-b transition-colors duration-300 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Markdown Studio
              </h1>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Convertisseur professionnel
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`rounded-lg p-2 transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:text-gray-900'}`}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            
            <button
              onClick={copyHtml}
              className="flex items-center space-x-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
              <Copy className="h-4 w-4" />
              <span>Copier HTML</span>
            </button>
            
            <button
              onClick={downloadHtml}
              className="flex items-center space-x-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              <Download className="h-4 w-4" />
              <span>Télécharger</span>
            </button>
            
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className={`rounded-lg p-2 transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:text-gray-900'}`}
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className={`mx-auto max-w-7xl p-4 ${isFullscreen ? 'fixed inset-0 z-50 pt-20' : ''}`}>
        <div className={`grid gap-4 ${isFullscreen ? 'h-full' : 'h-[calc(100vh-8rem)]'} lg:grid-cols-2`}>
          
          {/* Éditeur */}
          <div className={`flex flex-col overflow-hidden rounded-xl border shadow-lg transition-colors ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
            <div className={`flex items-center justify-between border-b px-4 py-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center space-x-2">
                <Code className={`h-4 w-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Éditeur Markdown
                </span>
              </div>
              <div className="text-xs text-gray-400">
                {markdown.length} caractères
              </div>
            </div>
            
            <textarea
              ref={textareaRef}
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className={`flex-1 resize-none border-0 p-4 font-mono text-sm leading-6 focus:outline-none focus:ring-0 ${isDarkMode ? 'bg-gray-800 text-gray-100 placeholder-gray-500' : 'bg-white text-gray-900 placeholder-gray-400'}`}
              placeholder="Commencez à écrire votre Markdown..."
              spellCheck="false"
            />
          </div>

          {/* Aperçu */}
          <div className={`flex flex-col overflow-hidden rounded-xl border shadow-lg transition-colors ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
            <div className={`flex items-center justify-between border-b px-4 py-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex space-x-1">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    activeTab === 'preview' 
                      ? 'bg-blue-100 text-blue-700' 
                      : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Eye className="h-4 w-4" />
                  <span>Aperçu</span>
                </button>
                <button
                  onClick={() => setActiveTab('html')}
                  className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    activeTab === 'html' 
                      ? 'bg-blue-100 text-blue-700' 
                      : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Code className="h-4 w-4" />
                  <span>HTML</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              {activeTab === 'preview' ? (
                <div className={`p-6 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                  <div 
                    className={`mx-auto max-w-none rounded-lg border p-8 shadow-sm ${isDarkMode ? 'border-gray-700 bg-gray-800 text-gray-100' : 'border-gray-100 bg-white text-gray-900'}`}
                    dangerouslySetInnerHTML={{ __html: htmlOutput }} 
                  />
                </div>
              ) : (
                <pre className={`p-4 text-xs font-mono leading-5 ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
                  {generateFullHtml(htmlOutput)}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarkdownToHtmlConverter;