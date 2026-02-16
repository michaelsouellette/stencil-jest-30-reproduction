import { newSpecPage } from '@stencil/core/testing';
import { MyButton } from './my-button';

describe('my-button', () => {
  it('renders with default text', async () => {
    const page = await newSpecPage({
      components: [MyButton],
      html: `<my-button></my-button>`,
    });
    
    const button = page.root.shadowRoot.querySelector('button');
    expect(button.textContent).toBe('Click me');
  });

  it('renders with custom text', async () => {
    const page = await newSpecPage({
      components: [MyButton],
      html: `<my-button text="Custom"></my-button>`,
    });
    
    const button = page.root.shadowRoot.querySelector('button');
    expect(button.textContent).toBe('Custom');
  });
});
