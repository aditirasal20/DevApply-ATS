import toast from 'react-hot-toast';

export async function copyResult(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  } catch {
    toast.error('Could not copy. Select the result text and copy it manually.');
  }
}

export function downloadResult(text, filename) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  const element = document.createElement('a');
  element.href = url;
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  element.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
