/**
 * Format a timestamp into a human-readable relative time string
 */
export const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
    return 'Just now';
  } else if (minutes < 60) {
    return `${minutes}m ago`;
  } else if (hours < 24) {
    return `${hours}h ago`;
  } else if (days < 7) {
    return `${days}d ago`;
  } else {
    // Format as date
    const date = new Date(timestamp);
    const month = date.toLocaleString('default', {month: 'short'});
    const day = date.getDate();
    return `${month} ${day}`;
  }
};

/**
 * Get a preview of the note body (first line, truncated)
 */
export const getPreviewText = (body: string, maxLength: number = 100): string => {
  if (!body) {
    return 'No additional text';
  }

  // Get first line
  const firstLine = body.split('\n')[0];
  
  if (firstLine.length <= maxLength) {
    return firstLine;
  }

  return firstLine.substring(0, maxLength) + '...';
};
