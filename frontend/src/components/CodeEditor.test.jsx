import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

// Mock @monaco-editor/react to a simple placeholder
vi.mock('@monaco-editor/react', () => {
  return {
    __esModule: true,
    default: (props) => {
      // render a div with data-testid so we can assert
      return (<div data-testid="mock-monaco">Editor Mock - {props.defaultLanguage}</div>);
    },
    useMonaco: () => null,
  };
});

import CodeEditor from './CodeEditor';

describe('CodeEditor', () => {
  it('renders mock editor and accepts language prop', () => {
    render(<CodeEditor language="python" value="print(1)" onChange={() => {}} />);
    const el = screen.getByTestId('mock-monaco');
    expect(el).toBeDefined();
    expect(el.textContent).toContain('python');
  });
});
