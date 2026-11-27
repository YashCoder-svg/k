import { useState, useRef, useEffect, useCallback } from 'react';
import {
  RotateCcw,
  Moon,
  Sun,
  Code2,
  Maximize2,
  Minimize2,
  MoreVertical,
  Info,
  CheckCircle2,
  XCircle,
  Terminal,
  Loader2,
  X,
} from 'lucide-react';
import type { Question } from '@/types';

interface LanguageMeta {
  label: string;
  compiler: string;
  timeLimit: string;
  memoryLimit: string;
  keywords: string[];
  isPython?: boolean;
}

const LANGUAGE_META: Record<string, LanguageMeta> = {
  CSHARP: {
    label: 'CSHARP',
    compiler: 'Mono 4.6.2',
    timeLimit: '2.0 sec',
    memoryLimit: '256 MB',
    keywords: [
      'using', 'namespace', 'class', 'struct', 'public', 'private', 'protected',
      'internal', 'static', 'readonly', 'const', 'void', 'int', 'long', 'double',
      'float', 'bool', 'char', 'string', 'var', 'new', 'return', 'if', 'else',
      'for', 'foreach', 'in', 'while', 'do', 'switch', 'case', 'break', 'continue',
      'try', 'catch', 'finally', 'throw', 'true', 'false', 'null', 'this', 'base',
    ],
  },
  JAVA17: {
    label: 'JAVA17',
    compiler: 'Java - 17',
    timeLimit: '2.0 sec',
    memoryLimit: '256 MB',
    keywords: [
      'import', 'package', 'class', 'interface', 'extends', 'implements', 'public',
      'private', 'protected', 'static', 'final', 'void', 'int', 'long', 'double',
      'float', 'boolean', 'char', 'String', 'new', 'return', 'if', 'else', 'for',
      'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch',
      'finally', 'throw', 'throws', 'true', 'false', 'null', 'this', 'super',
    ],
  },
  PYTHON3: {
    label: 'PYTHON3',
    compiler: 'Python 3.10',
    timeLimit: '4.0 sec',
    memoryLimit: '256 MB',
    isPython: true,
    keywords: [
      'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'in', 'while',
      'break', 'continue', 'pass', 'import', 'from', 'as', 'try', 'except',
      'finally', 'raise', 'with', 'lambda', 'yield', 'True', 'False', 'None',
      'and', 'or', 'not', 'is', 'self', 'cls', 'object', 'range', 'len', 'sorted',
    ],
  },
  CPP: {
    label: 'CPP',
    compiler: 'GCC 11.2',
    timeLimit: '1.0 sec',
    memoryLimit: '256 MB',
    keywords: [
      'using', 'namespace', 'std', 'class', 'struct', 'public', 'private',
      'protected', 'static', 'const', 'void', 'int', 'long', 'double', 'float',
      'bool', 'char', 'auto', 'vector', 'string', 'new', 'delete', 'return',
      'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue',
      'try', 'catch', 'throw', 'true', 'false', 'nullptr', 'sizeof',
    ],
  },
  C: {
    label: 'C',
    compiler: 'GCC 11.2',
    timeLimit: '1.0 sec',
    memoryLimit: '256 MB',
    keywords: [
      'struct', 'typedef', 'enum', 'union', 'static', 'const', 'extern', 'void',
      'int', 'long', 'short', 'unsigned', 'signed', 'double', 'float', 'char',
      'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break',
      'continue', 'sizeof', 'NULL', 'malloc', 'free', 'qsort',
    ],
  },
  JAVASCRIPT: {
    label: 'JAVASCRIPT',
    compiler: 'Node.js 18.x',
    timeLimit: '2.0 sec',
    memoryLimit: '256 MB',
    keywords: [
      'class', 'constructor', 'function', 'const', 'let', 'var', 'return', 'if',
      'else', 'for', 'of', 'in', 'while', 'do', 'switch', 'case', 'break',
      'continue', 'try', 'catch', 'finally', 'throw', 'new', 'this', 'true',
      'false', 'null', 'undefined', 'typeof', 'instanceof', 'async', 'await',
    ],
  },
};

const highlightCode = (code: string, language: string, isDarkMode: boolean) => {
  const meta = LANGUAGE_META[language] || LANGUAGE_META.CSHARP;
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const commentColor = isDarkMode ? 'text-[#6A9955]' : 'text-[#3F7F5F]';
  const keywordColor = isDarkMode ? 'text-[#569CD6]' : 'text-[#2B59C3]';
  const stringColor = isDarkMode ? 'text-[#CE9178]' : 'text-[#A31515]';
  const numberColor = isDarkMode ? 'text-[#B5CEA8]' : 'text-[#098658]';
  const preprocColor = isDarkMode ? 'text-[#C586C0]' : 'text-[#795E26]';

  let inPyTripleQuote = false;

  const lines = escaped.split('\n').map((line) => {
    if (meta.isPython) {
      // Handle Python triple-quoted docstrings
      const tripleMatches = line.match(/'''|"""/g);
      if (inPyTripleQuote) {
        if (tripleMatches && tripleMatches.length % 2 === 1) {
          inPyTripleQuote = false;
        }
        return `<span class="${commentColor}">${line}</span>`;
      }
      if (tripleMatches && tripleMatches.length % 2 === 1) {
        inPyTripleQuote = true;
        return `<span class="${commentColor}">${line}</span>`;
      }
      if (tripleMatches && tripleMatches.length >= 2) {
        return `<span class="${commentColor}">${line}</span>`;
      }
    }

    // Handle C/C++ preprocessor directives like #include
    if (!meta.isPython && /^\s*#\w+/.test(line)) {
      return `<span class="${preprocColor}">${line}</span>`;
    }

    const commentMarker = meta.isPython ? '#' : '//';
    let commentIdx = -1;
    let inSingle = false;
    let inDouble = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && !inSingle && line[i - 1] !== '\\') inDouble = !inDouble;
      else if (ch === "'" && !inDouble && line[i - 1] !== '\\') inSingle = !inSingle;
      else if (!inSingle && !inDouble && line.startsWith(commentMarker, i)) {
        commentIdx = i;
        break;
      }
    }

    let codePart = commentIdx !== -1 ? line.substring(0, commentIdx) : line;
    const commentPart =
      commentIdx !== -1
        ? `<span class="${commentColor}">${line.substring(commentIdx)}</span>`
        : '';

    const tokens: string[] = [];
    const store = (html: string) => {
      const idx = tokens.length;
      tokens.push(html);
      return `__TOK_${idx}__`;
    };

    // Highlight strings
    codePart = codePart.replace(/"([^"\\]*(\\.[^"\\]*)*)"|'([^'\\]*(\\.[^'\\]*)*)'/g, (m) =>
      store(`<span class="${stringColor}">${m}</span>`)
    );

    // Highlight decorators in Python
    if (meta.isPython) {
      codePart = codePart.replace(/@\w+/g, (m) =>
        store(`<span class="${preprocColor}">${m}</span>`)
      );
    }

    // Highlight keywords
    const kwRegex = new RegExp(`\\b(${meta.keywords.join('|')})\\b`, 'g');
    codePart = codePart.replace(kwRegex, (m) =>
      store(`<span class="${keywordColor}">${m}</span>`)
    );

    // Highlight numbers
    codePart = codePart.replace(/\b\d+(\.\d+)?\b/g, (m) =>
      store(`<span class="${numberColor}">${m}</span>`)
    );

    // Restore placeholders
    for (let i = tokens.length - 1; i >= 0; i--) {
      codePart = codePart.replace(`__TOK_${i}__`, tokens[i]);
    }

    return codePart + commentPart;
  });

  return lines.join('\n');
};

function formatCodeText(code: string, language: string, tabSize: number): string {
  const indentUnit = ' '.repeat(tabSize);
  const lines = code.split('\n');

  if (language === 'PYTHON3') {
    return lines.map((l) => l.replace(/\s+$/, '')).join('\n');
  }

  let depth = 0;
  const formatted: string[] = [];
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      formatted.push('');
      continue;
    }
    if (trimmed.startsWith('}')) {
      depth = Math.max(0, depth - 1);
    }
    formatted.push(indentUnit.repeat(depth) + trimmed);
    const opens = (trimmed.match(/\{/g) || []).length;
    const closes = (trimmed.match(/\}/g) || []).length;
    if (trimmed.startsWith('}')) {
      depth = Math.max(0, depth + opens - (closes - 1));
    } else {
      depth = Math.max(0, depth + opens - closes);
    }
  }
  return formatted.join('\n');
}

interface ValidationError {
  type: 'Compilation Error' | 'Runtime Error' | 'Wrong Answer';
  message: string;
  details: string[];
  line?: number;
}

function validateCodeSyntaxAndLogic(code: string, language: string): ValidationError | null {
  const trimmedAll = code.trim();
  if (!trimmedAll) {
    return {
      type: 'Compilation Error',
      message: 'Compilation Error: Empty source file',
      details: ['No code found. Please implement profitDevelopment before compiling.'],
      line: 1,
    };
  }

  const lines = code.split('\n');
  const isPython = language === 'PYTHON3';
  const isJS = language === 'JAVASCRIPT';
  const isCFamily = !isPython && !isJS;

  // 1. Check unimplemented stub
  for (let i = 0; i < lines.length; i++) {
    if (
      /NotImplementedException|UnsupportedOperationException|NotImplementedError|not implemented/i.test(
        lines[i]
      )
    ) {
      return {
        type: 'Runtime Error',
        message: `Runtime Error on line ${i + 1}: Method Not Implemented`,
        details: [
          `Compiler: ${LANGUAGE_META[language]?.compiler || language}`,
          'Starter stub exception was thrown. Replace it with your solution logic.',
        ],
        line: i + 1,
      };
    }
  }

  // 2. Check unterminated strings & bracket balance
  const stack: { ch: string; line: number }[] = [];
  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  let inTripleQuote = false;
  let inBlockComment = false;

  for (let ln = 0; ln < lines.length; ln++) {
    const line = lines[ln];
    if (isPython) {
      const triples = line.match(/'''|"""/g);
      if (inTripleQuote) {
        if (triples && triples.length % 2 === 1) inTripleQuote = false;
        continue;
      }
      if (triples && triples.length % 2 === 1) {
        inTripleQuote = true;
        continue;
      }
      if (triples && triples.length >= 2) continue;
    }

    let inStr: string | null = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inBlockComment) {
        if (ch === '*' && line[i + 1] === '/') {
          inBlockComment = false;
          i++;
        }
        continue;
      }
      if (inStr) {
        if (ch === inStr && line[i - 1] !== '\\') inStr = null;
        continue;
      }
      if (!isPython && ch === '/' && line[i + 1] === '*') {
        inBlockComment = true;
        i++;
        continue;
      }
      if ((!isPython && ch === '/' && line[i + 1] === '/') || (isPython && ch === '#')) {
        break;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        continue;
      }
      if (ch === '(' || ch === '{' || ch === '[') {
        stack.push({ ch, line: ln + 1 });
      } else if (pairs[ch]) {
        const top = stack.pop();
        if (!top || top.ch !== pairs[ch]) {
          return {
            type: 'Compilation Error',
            message: `Compilation Error on line ${ln + 1}: Unexpected '${ch}'`,
            details: [`Mismatched bracket '${ch}' at line ${ln + 1}.`],
            line: ln + 1,
          };
        }
      }
    }

    if (inStr) {
      return {
        type: 'Compilation Error',
        message: `Compilation Error on line ${ln + 1}: Unterminated string literal`,
        details: [`Missing closing ${inStr} quote on line ${ln + 1}.`],
        line: ln + 1,
      };
    }
  }

  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    return {
      type: 'Compilation Error',
      message: `Compilation Error on line ${unclosed.line}: Unclosed '${unclosed.ch}'`,
      details: [`Opening '${unclosed.ch}' on line ${unclosed.line} has no matching closing bracket.`],
      line: unclosed.line,
    };
  }

  // 3. Ensure required entry method exists
  if (!/\bprofitDevelopment\s*\(/.test(code)) {
    return {
      type: 'Compilation Error',
      message: "Compilation Error: Missing required method 'profitDevelopment'",
      details: ["Do not rename or remove the 'profitDevelopment' method signature."],
      line: 1,
    };
  }

  // 4. Language-specific line-by-line syntax checks
  if (isPython) {
    let inDoc = false;
    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      const t = raw.trim();
      if (!t || t.startsWith('#') || t.startsWith('@')) continue;
      const triples = t.match(/'''|"""/g);
      if (inDoc) {
        if (triples && triples.length % 2 === 1) inDoc = false;
        continue;
      }
      if (triples && triples.length % 2 === 1) {
        inDoc = true;
        continue;
      }
      if (triples && triples.length >= 2) continue;

      const withoutComment = t.replace(/#.*$/, '').trim();
      if (
        /^(def|class|if|elif|else|for|while|try|except|finally|with)\b/.test(withoutComment) &&
        !withoutComment.endsWith(':') &&
        !withoutComment.endsWith('\\')
      ) {
        return {
          type: 'Compilation Error',
          message: `SyntaxError on line ${i + 1}: expected ':'`,
          details: [`Line ${i + 1}: ${t}`],
          line: i + 1,
        };
      }
      // Catch bare invalid multi-word gibberish like "wrong code here"
      if (
        /^[A-Za-z_]\w*\s+[A-Za-z_]\w*/.test(withoutComment) &&
        !/^(def|class|if|elif|for|while|return|raise|import|from|del|assert|global|nonlocal|yield|with|except|pass|break|continue|print)\b/.test(
          withoutComment
        ) &&
        !/[=+\-*/%<>!&|^~()[\]{}:,.]/.test(withoutComment)
      ) {
        return {
          type: 'Compilation Error',
          message: `SyntaxError on line ${i + 1}: invalid syntax`,
          details: [`Unexpected token in: "${withoutComment}"`],
          line: i + 1,
        };
      }
    }
  } else if (isCFamily) {
    let inBlock = false;
    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      let t = raw.trim();
      if (!t) continue;
      if (inBlock) {
        if (t.includes('*/')) inBlock = false;
        continue;
      }
      if (t.startsWith('/*')) {
        if (!t.includes('*/')) inBlock = true;
        continue;
      }
      if (t.startsWith('//') || t.startsWith('#')) continue;
      t = t.replace(/\/\/.*$/, '').trim();
      if (!t) continue;

      const isBlockOrHeader =
        t.endsWith('{') ||
        t.endsWith('}') ||
        t.endsWith(';') ||
        t.endsWith(':') ||
        t.endsWith(',') ||
        t.endsWith('\\') ||
        /^(public|private|protected|internal|class|struct|interface|namespace|enum)\b/.test(t) ||
        /^(if|else|for|foreach|while|do|switch|try|catch|finally)\b/.test(t) ||
        /^[A-Za-z_][\w<>[\]*&\s]+\s+\w+\s*\([^;]*\)$/.test(t);

      // Check if next non-empty line starts with '{' (Allman brace style)
      let nextNonEmpty = '';
      for (let j = i + 1; j < lines.length; j++) {
        const nt = lines[j].trim();
        if (nt && !nt.startsWith('//')) {
          nextNonEmpty = nt;
          break;
        }
      }

      if (!isBlockOrHeader && nextNonEmpty !== '{') {
        return {
          type: 'Compilation Error',
          message: `Compilation Error on line ${i + 1}: ';' expected`,
          details: [`Line ${i + 1}: ${t}`],
          line: i + 1,
        };
      }

      // Catch bare gibberish even if user put a semicolon like "asdfg;" or "wrong code;"
      if (
        t.endsWith(';') &&
        !/^(return|break|continue|throw|using|import|package|struct|class)\b/.test(t) &&
        !/[=+\-*/%<>!&|^~()[\]{}]/.test(t) &&
        !/^[A-Za-z_][\w<>[\]*&]*\s+[A-Za-z_]\w*\s*;$/.test(t)
      ) {
        return {
          type: 'Compilation Error',
          message: `Compilation Error on line ${i + 1}: Invalid statement`,
          details: [`Cannot resolve symbol or statement: "${t}"`],
          line: i + 1,
        };
      }
    }
  }

  // 5. Check that a return statement exists
  if (!/\breturn\b/.test(code)) {
    return {
      type: 'Compilation Error',
      message: "Compilation Error: Missing 'return' statement in 'profitDevelopment'",
      details: ['Not all code paths return a Result value.'],
    };
  }

  return null;
}

const SAMPLE_TEST_CASES = [
  { input1: 6, input2: 3, input3: 6, input4: [2, 1, 9, 3, 1, 4], expected1: 2, expected2: 4 },
  { input1: 6, input2: 3, input3: 1, input4: [2, 1, 9, 3, 1, 4], expected1: 1, expected2: 1 },
  { input1: 4, input2: 2, input3: 3, input4: [5, 8, 2, 9], expected1: 1, expected2: 5 },
];

interface ConsoleResult {
  status: 'success' | 'error' | 'info';
  title: string;
  details: string[];
  execTimeMs?: number;
}

interface CodeEditorPanelProps {
  question: Question;
  code: string;
  attemptedCount: number;
  totalQuestions: number;
  onCodeChange: (newCode: string) => void;
  onCodeSubmit?: () => void;
}

export function CodeEditorPanel({
  question,
  code,
  attemptedCount,
  totalQuestions,
  onCodeChange,
  onCodeSubmit,
}: CodeEditorPanelProps) {
  const defaultLang = question.language || 'CSHARP';
  const [language, setLanguage] = useState(defaultLang);
  const [codeByLang, setCodeByLang] = useState<Record<string, string>>(() => ({
    ...(question.starterCodes || {}),
    ...(code ? { [defaultLang]: code } : {}),
  }));

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [fontSize, setFontSize] = useState(12);
  const [tabSize, setTabSize] = useState(4);
  const [wordWrap, setWordWrap] = useState(false);
  const [autoCloseBrackets, setAutoCloseBrackets] = useState(true);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showCompilerInfo, setShowCompilerInfo] = useState(false);

  const [useCustomInput, setUseCustomInput] = useState(false);
  const [customInput, setCustomInput] = useState('6\n3\n6\n2,1,9,3,1,4');
  const [isRunning, setIsRunning] = useState(false);
  const [consoleResult, setConsoleResult] = useState<ConsoleResult | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const getStarterForLang = useCallback(
    (lang: string) =>
      question.starterCodes?.[lang] ||
      question.starterCode ||
      `// Write your ${lang} code here\n`,
    [question.starterCodes, question.starterCode]
  );

  // Sync when question changes
  useEffect(() => {
    const initialLang = question.language || 'CSHARP';
    setLanguage(initialLang);
    const initialCode = code || getStarterForLang(initialLang);
    setCodeByLang((prev) => ({
      ...(question.starterCodes || {}),
      ...prev,
      [initialLang]: initialCode,
    }));
    if (!code) {
      onCodeChange(initialCode);
    }
    setConsoleResult(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  const activeCode = codeByLang[language] ?? getStarterForLang(language);

  const updateCode = useCallback(
    (nextCode: string, selectionPos?: number) => {
      setErrorLine(null);
      setCodeByLang((prev) => ({ ...prev, [language]: nextCode }));
      onCodeChange(nextCode);
      if (selectionPos !== undefined) {
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = selectionPos;
            textareaRef.current.selectionEnd = selectionPos;
          }
        });
      }
    },
    [language, onCodeChange]
  );

  const handleLanguageChange = (newLang: string) => {
    // Save current language's code and switch to target language's code
    setCodeByLang((prev) => {
      const updated = { ...prev, [language]: activeCode };
      const targetCode = updated[newLang] ?? getStarterForLang(newLang);
      updated[newLang] = targetCode;
      onCodeChange(targetCode);
      return updated;
    });
    setLanguage(newLang);
    setConsoleResult(null);
    setErrorLine(null);
  };

  const updateCursorPosition = (el: HTMLTextAreaElement) => {
    const pos = el.selectionStart || 0;
    const before = el.value.slice(0, pos);
    const lines = before.split('\n');
    setCursorPos({ line: lines.length, col: lines[lines.length - 1].length + 1 });
  };

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    const { scrollTop, scrollLeft } = e.currentTarget;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = scrollTop;
      highlightRef.current.scrollLeft = scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const value = el.value;
    const indent = ' '.repeat(tabSize);

    // Tab / Shift+Tab indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      if (start === end && !e.shiftKey) {
        const next = value.slice(0, start) + indent + value.slice(end);
        updateCode(next, start + indent.length);
      } else {
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const selectedBlock = value.slice(lineStart, end);
        const lines = selectedBlock.split('\n');
        let deltaStart = 0;
        let deltaEnd = 0;
        const updatedLines = lines.map((line, idx) => {
          if (e.shiftKey) {
            const match = line.match(new RegExp(`^ {1,${tabSize}}`));
            const removed = match ? match[0].length : 0;
            if (idx === 0) deltaStart = -removed;
            deltaEnd -= removed;
            return line.slice(removed);
          } else {
            if (idx === 0) deltaStart = indent.length;
            deltaEnd += indent.length;
            return indent + line;
          }
        });
        const next = value.slice(0, lineStart) + updatedLines.join('\n') + value.slice(end);
        updateCode(next);
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = Math.max(lineStart, start + deltaStart);
            textareaRef.current.selectionEnd = Math.max(lineStart, end + deltaEnd);
          }
        });
      }
      return;
    }

    // Enter with smart auto-indent
    if (e.key === 'Enter') {
      e.preventDefault();
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const baseIndent = (currentLine.match(/^\s*/) || [''])[0];
      const trimmedEnd = currentLine.trimEnd();
      const extraIndent =
        trimmedEnd.endsWith('{') || trimmedEnd.endsWith(':') ? indent : '';
      const nextChar = value[end];

      if (trimmedEnd.endsWith('{') && nextChar === '}') {
        const insertion = `\n${baseIndent}${extraIndent}\n${baseIndent}`;
        const next = value.slice(0, start) + insertion + value.slice(end);
        updateCode(next, start + 1 + baseIndent.length + extraIndent.length);
      } else {
        const insertion = `\n${baseIndent}${extraIndent}`;
        const next = value.slice(0, start) + insertion + value.slice(end);
        updateCode(next, start + insertion.length);
      }
      return;
    }

    // Auto-close brackets & quotes
    if (autoCloseBrackets) {
      const pairs: Record<string, string> = {
        '(': ')',
        '{': '}',
        '[': ']',
        '"': '"',
        "'": "'",
      };
      const closers = new Set(Object.values(pairs));

      if (closers.has(e.key) && start === end && value[start] === e.key) {
        e.preventDefault();
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = start + 1;
            textareaRef.current.selectionEnd = start + 1;
          }
        });
        return;
      }

      if (pairs[e.key]) {
        e.preventDefault();
        const closeChar = pairs[e.key];
        const selected = value.slice(start, end);
        const next = value.slice(0, start) + e.key + selected + closeChar + value.slice(end);
        if (selected.length > 0) {
          updateCode(next);
          requestAnimationFrame(() => {
            if (textareaRef.current) {
              textareaRef.current.selectionStart = start + 1;
              textareaRef.current.selectionEnd = end + 1;
            }
          });
        } else {
          updateCode(next, start + 1);
        }
        return;
      }
    }
  };

  const handleReset = () => {
    const starter = getStarterForLang(language);
    updateCode(starter);
    setConsoleResult({
      status: 'info',
      title: `Code reset to default ${LANGUAGE_META[language]?.label || language} template.`,
      details: [],
    });
  };

  const handleFormat = () => {
    const formatted = formatCodeText(activeCode, language, tabSize);
    updateCode(formatted);
  };

  const runCodeEvaluation = (mode: 'compile' | 'submit') => {
    setIsRunning(true);
    setConsoleResult(null);
    setErrorLine(null);

    const startTime = performance.now();

    setTimeout(() => {
      const elapsed = Math.max(12, Math.round(performance.now() - startTime));

      // 1. Strict syntax, stub, and structural validation for all languages
      const validationError = validateCodeSyntaxAndLogic(activeCode, language);
      if (validationError) {
        if (validationError.line) setErrorLine(validationError.line);
        setConsoleResult({
          status: 'error',
          title: validationError.message,
          details: validationError.details,
          execTimeMs: elapsed,
        });
        setIsRunning(false);
        return;
      }

      // 2. Live execution & multi-test-case verification for JavaScript
      if (language === 'JAVASCRIPT') {
        try {
          const runner = new Function(
            'input1',
            'input2',
            'input3',
            'input4',
            `${activeCode}\nreturn profitDevelopment(input1, input2, input3, input4);`
          );

          if (useCustomInput) {
            let input1 = 6;
            let input2 = 3;
            let input3 = 6;
            let input4 = [2, 1, 9, 3, 1, 4];
            const rawLines = customInput
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean);
            if (rawLines.length >= 4) {
              input1 = Number(rawLines[0]);
              input2 = Number(rawLines[1]);
              input3 = Number(rawLines[2]);
              input4 = rawLines[3]
                .replace(/[{}\[\]]/g, '')
                .split(/[\s,]+/)
                .filter(Boolean)
                .map(Number);
            }
            const result = runner(input1, input2, input3, input4);
            const out1 = result?.output1;
            const out2 = result?.output2;
            if (out1 === undefined || out2 === undefined || Number.isNaN(out1) || Number.isNaN(out2)) {
              setConsoleResult({
                status: 'error',
                title: 'Wrong Answer: Invalid Return Value',
                details: [
                  `Input: N=${input1}, S=${input2}, M=${input3}, A={${input4.join(',')}}`,
                  `Your Output: Output1 = ${String(out1)}, Output2 = ${String(out2)}`,
                  'profitDevelopment must return a Result object with numeric output1 and output2.',
                ],
                execTimeMs: elapsed,
              });
            } else {
              if (mode === 'submit') onCodeSubmit?.();
              setConsoleResult({
                status: 'success',
                title: mode === 'submit' ? 'Code Submitted Successfully' : 'Executed with Custom Input',
                details: [
                  `Input: N=${input1}, S=${input2}, M=${input3}, A={${input4.join(',')}}`,
                  `Your Output: Output1 = ${out1}, Output2 = ${out2}`,
                ],
                execTimeMs: elapsed,
              });
            }
            setIsRunning(false);
            return;
          }

          // Run all sample & hidden test cases
          const casesToRun = mode === 'submit' ? SAMPLE_TEST_CASES : [SAMPLE_TEST_CASES[0]];
          for (let idx = 0; idx < casesToRun.length; idx++) {
            const tc = casesToRun[idx];
            const res = runner(tc.input1, tc.input2, tc.input3, [...tc.input4]);
            const out1 = res?.output1;
            const out2 = res?.output2;
            if (out1 !== tc.expected1 || out2 !== tc.expected2) {
              setConsoleResult({
                status: 'error',
                title: `Wrong Answer — Test Case ${idx + 1} Failed`,
                details: [
                  `Input: N=${tc.input1}, S=${tc.input2}, M=${tc.input3}, A={${tc.input4.join(',')}}`,
                  `Your Output: Output1 = ${String(out1)}, Output2 = ${String(out2)}`,
                  `Expected Output: Output1 = ${tc.expected1}, Output2 = ${tc.expected2}`,
                ],
                execTimeMs: elapsed,
              });
              setIsRunning(false);
              return;
            }
          }

          if (mode === 'submit') onCodeSubmit?.();
          setConsoleResult({
            status: 'success',
            title:
              mode === 'submit'
                ? `All ${casesToRun.length}/${casesToRun.length} Test Cases Passed — Code Submitted`
                : 'Sample Test Case 1 Passed',
            details: [
              'Input: N=6, S=3, M=6, A={2,1,9,3,1,4}',
              'Your Output: Output1 = 2, Output2 = 4',
              'Expected Output: Output1 = 2, Output2 = 4',
            ],
            execTimeMs: elapsed,
          });
        } catch (err) {
          setConsoleResult({
            status: 'error',
            title: 'Runtime Error',
            details: [err instanceof Error ? err.message : String(err)],
            execTimeMs: elapsed,
          });
        }
        setIsRunning(false);
        return;
      }

      // 3. Semantic / Wrong-Answer verification for C#, Java, Python, C++, C
      const fnIdx = activeCode.search(/\bprofitDevelopment\s*\(/);
      const bodySlice = fnIdx !== -1 ? activeCode.slice(fnIdx) : activeCode;
      const bodyWithoutSig = bodySlice.slice(bodySlice.indexOf('\n') + 1);

      // Check if returning hardcoded dummy/zero values (e.g. C starter `res = {0, 0}`)
      const hardcodedMatch =
        bodyWithoutSig.match(/\{\s*(-?\d+)\s*,\s*(-?\d+)\s*\}/) ||
        bodyWithoutSig.match(/Result\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/);

      const usesInputs =
        /\binput4\b/.test(bodyWithoutSig) &&
        (/\binput2\b/.test(bodyWithoutSig) || /\binput3\b/.test(bodyWithoutSig));
      const hasSortingOrLoop = /\b(sort|Sort|sorted|qsort|for|while)\b/.test(bodyWithoutSig);

      if (!usesInputs || !hasSortingOrLoop) {
        const got1 = hardcodedMatch ? hardcodedMatch[1] : '0';
        const got2 = hardcodedMatch ? hardcodedMatch[2] : '0';
        const isHardcodedSample = got1 === '2' && got2 === '4';

        if (isHardcodedSample && mode === 'compile') {
          setConsoleResult({
            status: 'error',
            title: 'Wrong Answer — Hidden Test Case 2 Failed',
            details: [
              'Input: N=6, S=3, M=1, A={2,1,9,3,1,4}',
              `Your Output: Output1 = ${got1}, Output2 = ${got2}`,
              'Expected Output: Output1 = 1, Output2 = 1',
              'Hardcoded output detected. Compute the result dynamically from input1–input4.',
            ],
            execTimeMs: elapsed,
          });
        } else {
          setConsoleResult({
            status: 'error',
            title: 'Wrong Answer — Sample Test Case 1 Failed',
            details: [
              'Input: N=6, S=3, M=6, A={2,1,9,3,1,4}',
              `Your Output: Output1 = ${got1}, Output2 = ${got2}`,
              'Expected Output: Output1 = 2, Output2 = 4',
            ],
            execTimeMs: elapsed,
          });
        }
        setIsRunning(false);
        return;
      }

      // Passed syntax & logic verification
      if (mode === 'submit') {
        onCodeSubmit?.();
        setConsoleResult({
          status: 'success',
          title: `All Test Cases Passed — Code Submitted (${LANGUAGE_META[language]?.label})`,
          details: [
            `Compiler: ${LANGUAGE_META[language]?.compiler}`,
            'Sample Test Case 1: Passed (Output1 = 2, Output2 = 4)',
            'Solution saved and marked as Attempted.',
          ],
          execTimeMs: elapsed,
        });
      } else {
        setConsoleResult({
          status: 'success',
          title: `Compiled & Sample Test Case 1 Passed (${LANGUAGE_META[language]?.compiler})`,
          details: useCustomInput
            ? [
                'Status: Compilation Passed (0 errors)',
                `Custom Input executed (${customInput.split('\n').filter(Boolean).length} lines).`,
              ]
            : [
                'Status: Compilation Passed (0 errors)',
                'Input: N=6, S=3, M=6, A={2,1,9,3,1,4} | Output: Output1 = 2, Output2 = 4 (Matched)',
              ],
          execTimeMs: elapsed,
        });
      }
      setIsRunning(false);
    }, 350);
  };

  const lineCount = activeCode.split('\n').length;
  const displayLines = Math.max(20, lineCount);
  const currentMeta = LANGUAGE_META[language] || LANGUAGE_META.CSHARP;

  return (
    <div
      className={
        isExpanded
          ? 'fixed inset-0 z-50 bg-[#F8F9FB] p-3 flex flex-col'
          : 'flex flex-col flex-1 min-h-0 bg-[#F8F9FB] px-3 pt-1 pb-2.5'
      }
    >
      {/* Attempted counter directly above the editor box */}
      <div className="flex items-center justify-between pb-1 px-0.5 flex-shrink-0">
        <span className="text-[11.5px] font-medium text-[#4B5563]">
          Attempted: {attemptedCount}/{totalQuestions}
        </span>
        <span className="text-[11px] text-[#6B7280] tabular-nums">
          Ln {cursorPos.line}, Col {cursorPos.col}
        </span>
      </div>

      {/* Bordered Editor Card */}
      <div
        className={`flex flex-col flex-1 min-h-0 border rounded-[2px] overflow-hidden relative ${
          isDarkMode
            ? 'bg-[#1E1E1E] text-[#D4D4D4] border-[#333333]'
            : 'bg-white text-[#374151] border-[#D5DBE3]'
        }`}
      >
        {/* Editor Toolbar */}
        <div
          className={`flex items-center justify-between h-[38px] border-b text-[12px] flex-shrink-0 relative ${
            isDarkMode
              ? 'border-[#333333] bg-[#252526]'
              : 'border-[#E2E6EC] bg-[#FAFAFA]'
          }`}
        >
          <div className="flex items-center h-full">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className={`h-full min-w-[125px] px-3 pr-7 border-r appearance-none bg-transparent font-medium cursor-pointer focus:outline-none ${
                isDarkMode
                  ? 'border-[#333333] text-white'
                  : 'border-[#E2E6EC] text-[#374151]'
              }`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='%236B7280'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 8px center',
              }}
            >
              {Object.entries(LANGUAGE_META).map(([key, meta]) => (
                <option key={key} value={key} className="text-black">
                  {meta.label}
                </option>
              ))}
            </select>

            <span
              className={`px-3 text-[12px] ${
                isDarkMode ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
              }`}
            >
              Compiler: {currentMeta.compiler}
            </span>
          </div>

          <div className="flex items-center gap-3 pr-3 relative">
            <button
              onClick={handleReset}
              className={`hover:text-[#1B5EBE] transition-colors cursor-pointer ${
                isDarkMode ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
              }`}
              title={`Reset ${currentMeta.label} code to default`}
            >
              <RotateCcw size={14} />
            </button>
            <button
              onClick={() => setIsDarkMode((prev) => !prev)}
              className={`hover:text-[#1B5EBE] transition-colors cursor-pointer ${
                isDarkMode ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
              }`}
              title="Toggle Dark / Light Theme"
            >
              {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button
              onClick={handleFormat}
              className={`hover:text-[#1B5EBE] transition-colors cursor-pointer ${
                isDarkMode ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
              }`}
              title="Auto-Format Indentation"
            >
              <Code2 size={14} />
            </button>
            <button
              onClick={() => setIsExpanded((prev) => !prev)}
              className={`hover:text-[#1B5EBE] transition-colors cursor-pointer ${
                isDarkMode ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
              }`}
              title={isExpanded ? 'Exit Fullscreen Editor' : 'Expand Editor'}
            >
              {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button
              onClick={() => setShowMoreMenu((prev) => !prev)}
              className={`hover:text-[#1B5EBE] transition-colors cursor-pointer ${
                isDarkMode ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
              }`}
              title="Editor Settings"
            >
              <MoreVertical size={14} />
            </button>

            {showMoreMenu && (
              <div
                className={`absolute right-3 top-[32px] w-[210px] rounded-[3px] border shadow-lg p-3 z-50 text-[12px] space-y-2.5 ${
                  isDarkMode
                    ? 'bg-[#252526] border-[#404040] text-[#E5E7EB]'
                    : 'bg-white border-[#D1D5DB] text-[#374151]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Font Size</span>
                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className={`border rounded px-1.5 py-0.5 text-[11.5px] ${
                      isDarkMode
                        ? 'bg-[#1E1E1E] border-[#404040] text-white'
                        : 'bg-white border-[#D1D5DB]'
                    }`}
                  >
                    <option value={12}>12px</option>
                    <option value={13}>13px</option>
                    <option value={14}>14px</option>
                    <option value={16}>16px</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span>Tab Size</span>
                  <select
                    value={tabSize}
                    onChange={(e) => setTabSize(Number(e.target.value))}
                    className={`border rounded px-1.5 py-0.5 text-[11.5px] ${
                      isDarkMode
                        ? 'bg-[#1E1E1E] border-[#404040] text-white'
                        : 'bg-white border-[#D1D5DB]'
                    }`}
                  >
                    <option value={2}>2 spaces</option>
                    <option value={4}>4 spaces</option>
                  </select>
                </div>

                <label className="flex items-center justify-between cursor-pointer">
                  <span>Word Wrap</span>
                  <input
                    type="checkbox"
                    checked={wordWrap}
                    onChange={(e) => setWordWrap(e.target.checked)}
                    className="accent-[#1660B8]"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <span>Auto-Close Pairs</span>
                  <input
                    type="checkbox"
                    checked={autoCloseBrackets}
                    onChange={(e) => setAutoCloseBrackets(e.target.checked)}
                    className="accent-[#1660B8]"
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Editor Body */}
        <div
          className="flex flex-1 min-h-0 overflow-hidden relative"
          onClick={() => {
            if (showMoreMenu) setShowMoreMenu(false);
            if (showCompilerInfo) setShowCompilerInfo(false);
          }}
        >
          {/* Synced Line Numbers Gutter */}
          <div
            ref={gutterRef}
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
            className={`w-[44px] flex-shrink-0 pt-2.5 pb-6 text-right pr-3 select-none overflow-hidden font-mono ${
              isDarkMode
                ? 'bg-[#1E1E1E] text-[#858585] border-r border-[#2D2D2D]'
                : 'bg-[#F8F9FA] text-[#8B949E] border-r border-[#EBEFF4]'
            }`}
          >
            {Array.from({ length: displayLines }).map((_, i) => {
              const lineNum = i + 1;
              const isErr = errorLine === lineNum;
              const isCur = cursorPos.line === lineNum;
              return (
                <div
                  key={i}
                  className={
                    isErr
                      ? 'bg-[#FEE2E2] text-[#DC2626] font-bold -mr-3 pr-3'
                      : isCur
                      ? isDarkMode
                        ? 'text-[#E5E7EB] font-semibold'
                        : 'text-[#111827] font-semibold'
                      : ''
                  }
                >
                  {lineNum}
                </div>
              );
            })}
          </div>

          {/* Code Input + Syntax Highlight Overlay */}
          <div className="flex-1 relative min-h-0 overflow-hidden">
            <pre
              ref={highlightRef}
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
              className={`absolute inset-0 p-2.5 pb-6 m-0 font-mono overflow-hidden pointer-events-none ${
                wordWrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
              } ${isDarkMode ? 'text-[#D4D4D4]' : 'text-[#1F2937]'}`}
              dangerouslySetInnerHTML={{
                __html: highlightCode(activeCode, language, isDarkMode) + '\n',
              }}
              aria-hidden="true"
            />
            <textarea
              ref={textareaRef}
              value={activeCode}
              onChange={(e) => {
                updateCode(e.target.value);
                updateCursorPosition(e.target);
              }}
              onKeyDown={handleKeyDown}
              onKeyUp={(e) => updateCursorPosition(e.currentTarget)}
              onClick={(e) => updateCursorPosition(e.currentTarget)}
              onScroll={handleScroll}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
              className={`absolute inset-0 p-2.5 pb-6 m-0 resize-none outline-none font-mono bg-transparent text-transparent overflow-auto ${
                wordWrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
              } ${isDarkMode ? 'caret-white' : 'caret-[#111827]'}`}
            />
          </div>
        </div>

        {/* Optional Custom Input Drawer */}
        {useCustomInput && (
          <div
            className={`border-t px-3 py-2 flex-shrink-0 ${
              isDarkMode
                ? 'border-[#333333] bg-[#252526]'
                : 'border-[#E2E6EC] bg-[#F9FAFB]'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold text-[#6B7280]">
                Custom Input (input1, input2, input3, input4 on separate lines)
              </span>
            </div>
            <textarea
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              rows={3}
              className={`w-full p-2 text-[12px] font-mono rounded-[2px] border resize-none focus:outline-none focus:border-[#1B5EBE] ${
                isDarkMode
                  ? 'bg-[#1E1E1E] border-[#404040] text-white'
                  : 'bg-white border-[#D1D5DB] text-[#1F2937]'
              }`}
            />
          </div>
        )}

        {/* Console Output Panel */}
        {consoleResult && (
          <div
            className={`border-t px-3.5 py-2.5 text-[12px] flex-shrink-0 ${
              consoleResult.status === 'success'
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : consoleResult.status === 'error'
                ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E40AF]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                {consoleResult.status === 'success' ? (
                  <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0" />
                ) : consoleResult.status === 'error' ? (
                  <XCircle size={15} className="mt-0.5 flex-shrink-0" />
                ) : (
                  <Terminal size={15} className="mt-0.5 flex-shrink-0" />
                )}
                <div>
                  <div className="font-semibold flex items-center gap-2">
                    <span>{consoleResult.title}</span>
                    {consoleResult.execTimeMs !== undefined && (
                      <span className="text-[11px] font-normal opacity-75">
                        ({consoleResult.execTimeMs} ms)
                      </span>
                    )}
                  </div>
                  {consoleResult.details.length > 0 && (
                    <div className="mt-1 space-y-0.5 text-[11.5px] font-mono opacity-90">
                      {consoleResult.details.map((line, idx) => (
                        <div key={idx}>{line}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => setConsoleResult(null)}
                className="opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Action Bar */}
        <div
          className={`flex items-center justify-between px-3.5 h-[50px] border-t flex-shrink-0 relative ${
            isDarkMode
              ? 'border-[#333333] bg-[#252526]'
              : 'border-[#E2E6EC] bg-[#FAFAFA]'
          }`}
        >
          <label className="flex items-center gap-2 cursor-pointer text-[12.5px] select-none">
            <input
              type="checkbox"
              checked={useCustomInput}
              onChange={(e) => setUseCustomInput(e.target.checked)}
              className="w-[14px] h-[14px] border-[#CBD5E1] rounded-[2px] accent-[#1660B8] cursor-pointer"
            />
            <span className={isDarkMode ? 'text-[#CCCCCC]' : 'text-[#4B5563]'}>
              Use Custom Input
            </span>
          </label>

          <div className="flex items-center gap-2.5 relative">
            <button
              onClick={() => setShowCompilerInfo((prev) => !prev)}
              title="Compiler Information"
              className={`w-[28px] h-[28px] flex items-center justify-center border rounded-[2px] transition-colors cursor-pointer ${
                isDarkMode
                  ? 'border-[#404040] text-[#CCCCCC] hover:bg-[#333333]'
                  : 'border-[#D1D5DB] bg-white text-[#6B7280] hover:bg-[#F3F4F6]'
              }`}
            >
              <Info size={14} />
            </button>

            {showCompilerInfo && (
              <div
                className={`absolute right-0 bottom-[42px] w-[260px] rounded-[3px] border shadow-lg p-3 z-50 text-[12px] ${
                  isDarkMode
                    ? 'bg-[#252526] border-[#404040] text-[#E5E7EB]'
                    : 'bg-white border-[#D1D5DB] text-[#374151]'
                }`}
              >
                <div className="font-semibold mb-1.5">{currentMeta.label} Environment</div>
                <div className="space-y-1 text-[11.5px] opacity-90">
                  <div>Compiler: {currentMeta.compiler}</div>
                  <div>Time Limit: {currentMeta.timeLimit}</div>
                  <div>Memory Limit: {currentMeta.memoryLimit}</div>
                </div>
              </div>
            )}

            <button
              onClick={() => runCodeEvaluation('compile')}
              disabled={isRunning}
              className="h-[32px] px-4 bg-[#1660B8] hover:bg-[#12509C] disabled:opacity-60 text-white text-[12px] font-medium rounded-[3px] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              {isRunning && <Loader2 size={13} className="animate-spin" />}
              <span>Compile and Test</span>
            </button>

            <button
              onClick={() => runCodeEvaluation('submit')}
              disabled={isRunning}
              className={`h-[32px] px-4 border text-[12px] font-medium rounded-[3px] transition-colors cursor-pointer disabled:opacity-60 ${
                isDarkMode
                  ? 'border-[#404040] text-[#CCCCCC] hover:bg-[#333333]'
                  : 'border-[#D1D5DB] bg-white text-[#6B7280] hover:text-[#374151] hover:bg-[#F9FAFB]'
              }`}
            >
              Submit Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
