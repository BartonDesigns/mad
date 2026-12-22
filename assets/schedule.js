// =====================================================
// MEETING SCHEDULE: the only file to edit for meetings.
//
// It drives the top banner, the "Next club meeting" card,
// and every card and map in the Upcoming events list.
// Past meetings drop off by themselves.
//
// Key:   'YYYY-M' (month 1 to 12, no leading zero)
// Value: 'TBD', or an object:
//     name:    what people see, 'Venue, City'
//     address: street address, used for the map pin
//     agenda:  optional, one sentence
//
// Meetings are always the 2nd Thursday, 6:30 to 8:30 pm,
// so the date is worked out for you.
// =====================================================
const MEETING_SCHEDULE = {
    '2026-9': { name: 'Hopyard Alehouse, Pleasanton', address: '3015 Hopyard Rd, Suite H, Pleasanton, CA 94588' },
    '2026-10': {
        name: 'Heady Works, Livermore',
        address: '468 Franklin Lane, Unit B, Livermore, CA 94551',
        agenda: 'Open-style club competition (one style per member), plus NCHF photos and stories from attendees.'
    },
    '2026-11': { name: 'Hopyard Alehouse, Pleasanton', address: '3015 Hopyard Rd, Suite H, Pleasanton, CA 94588' },
    '2027-1': { name: 'Rivers End Brewing, Livermore', address: '2135 S Vasco Rd, Livermore, CA 94550' },
    '2027-2': 'TBD',
    '2027-3': { name: 'Hopyard Alehouse, Pleasanton', address: '3015 Hopyard Rd, Suite H, Pleasanton, CA 94588' },
    '2027-4': { name: 'Del Cielo Brewing, Livermore', address: '4771 Arroyo Vista, Suite B, Livermore, CA 94551' }
};

// ---------- Date and map helpers (no need to edit below) ----------
const Meetings = (function () {
    // month: 0 to 11. Thursday is day 4.
    function secondThursday(year, month) {
        const firstDow = new Date(year, month, 1).getDay();
        return new Date(year, month, 8 + ((4 - firstDow + 7) % 7), 18, 30);
    }

    // The meeting counts as upcoming until it ends at 8:30 pm
    function hasEnded(date, now) {
        return now > new Date(date.getFullYear(), date.getMonth(), date.getDate(), 20, 30);
    }

    function describe(date) {
        const entry = MEETING_SCHEDULE[date.getFullYear() + '-' + (date.getMonth() + 1)];
        const known = Boolean(entry) && entry !== 'TBD';
        const place = known ? (typeof entry === 'string' ? { name: entry } : entry) : {};
        const query = known
            ? encodeURIComponent(place.name.split(',')[0] + ', ' + (place.address || place.name + ', CA'))
            : '';
        return {
            date: date,
            known: known,
            name: place.name || '',
            address: place.address || '',
            agenda: place.agenda || '',
            embedUrl: known ? 'https://maps.google.com/maps?q=' + query + '&z=15&output=embed' : '',
            mapUrl: known ? 'https://www.google.com/maps/search/?api=1&query=' + query : ''
        };
    }

    function next(now) {
        let date = secondThursday(now.getFullYear(), now.getMonth());
        if (hasEnded(date, now)) date = secondThursday(now.getFullYear(), now.getMonth() + 1);
        return describe(date);
    }

    function upcoming(now) {
        return Object.keys(MEETING_SCHEDULE)
            .map(function (key) {
                const parts = key.split('-').map(Number);
                return secondThursday(parts[0], parts[1] - 1);
            })
            .filter(function (date) { return !hasEnded(date, now); })
            .sort(function (a, b) { return a - b; })
            .map(describe);
    }

    // 'Tonight', 'Tomorrow night', or ''
    function urgency(date, now) {
        const day = function (d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
        const daysOut = Math.round((day(date) - day(now)) / 86400000);
        return daysOut === 0 ? 'Tonight' : daysOut === 1 ? 'Tomorrow night' : '';
    }

    return { next: next, upcoming: upcoming, urgency: urgency };
})();
