/** The Homebrew cask install command, shown in the hero and offered in the command palette. */
export const BREW_COMMAND = 'brew install --cask egor-xyz/tap/devkitty';

/** Copies the Homebrew command. Resolves false when the browser blocks clipboard access. */
export async function copyBrewCommand(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(BREW_COMMAND);
    return true;
  } catch {
    return false;
  }
}
