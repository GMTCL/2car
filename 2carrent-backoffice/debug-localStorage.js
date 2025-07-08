// Debug script to check localStorage in backoffice
// Run this in browser console

console.log('=== Debugging localStorage ===');

// Check if user data exists
const userData = localStorage.getItem('user');
console.log('User data from localStorage:', userData);

if (userData) {
    try {
        const parsedUser = JSON.parse(userData);
        console.log('Parsed user data:', parsedUser);
        console.log('Token exists:', !!parsedUser.token);
        console.log('Token length:', parsedUser.token ? parsedUser.token.length : 0);
        console.log('Token preview:', parsedUser.token ? parsedUser.token.substring(0, 50) + '...' : 'No token');
    } catch (error) {
        console.error('Error parsing user data:', error);
    }
} else {
    console.log('No user data found in localStorage');
}

// Check all localStorage items
console.log('All localStorage items:');
for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    console.log(`${key}:`, value);
}

console.log('=== End Debug ==='); 