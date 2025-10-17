export function generateICS(events: {title:string;start:string;end:string;location?:string}[]) {
    const lines = [
        'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//BTS SIO//JPO//FR'
    ]
    for (const e of events) {
        lines.push('BEGIN:VEVENT')
        lines.push(`UID:${crypto.randomUUID()}@bts-sio`)
        lines.push(`DTSTAMP:${toICS(new Date())}`)
        lines.push(`DTSTART:${toICS(new Date(e.start))}`)
        lines.push(`DTEND:${toICS(new Date(e.end))}`)
        if (e.location) lines.push(`LOCATION:${escapeICS(e.location)}`)
        lines.push(`SUMMARY:${escapeICS(e.title)}`)
        lines.push('END:VEVENT')
    }
    lines.push('END:VCALENDAR')
    return lines.join('\r\n')
}
function toICS(d: Date) {
    const pad = (n: number) => String(n).padStart(2,'0')
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth()+1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
}
function escapeICS(s: string) { return s.replace(/,/g,'\\,').replace(/;/g,'\\;') }