export const SPORTS = [
    { key: 'CHESS', label: 'Chess', icon: '♟️' },
    { key: 'CRICKET', label: 'Cricket', icon: '🏏' },
    { key: 'BADMINTON', label: 'Badminton', icon: '🏸' },
    { key: 'FOOTBALL', label: 'Football', icon: '⚽' },
    { key: 'BASKETBALL', label: 'Basketball', icon: '🏀' },
    { key: 'TENNIS', label: 'Tennis', icon: '🎾' },
    { key: 'VOLLEYBALL', label: 'Volleyball', icon: '🏐' },
    { key: 'RUNNING', label: 'Running', icon: '🏃' },
    { key: 'CYCLING', label: 'Cycling', icon: '🚴' },
    { key: 'HIKING', label: 'Hiking', icon: '🥾' },
    { key: 'TABLE_TENNIS', label: 'Table Tennis', icon: '🏓' },
    { key: 'SWIMMING', label: 'Swimming', icon: '🏊' },
    { key: 'OTHER', label: 'Other', icon: '🎯' },
];

export function getSportInfo(key) {
    return SPORTS.find(s => s.key === key) || { key, label: key, icon: '🎯' };
}

export function formatDateTime(dateTimeStr) {
    if (!dateTimeStr) return '';
    const date = new Date(dateTimeStr);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}

export function getInitials(name) {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}
