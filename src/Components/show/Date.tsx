export const Date = ({ date }: { date: string }) => {
    const JSDate = globalThis.Date;
    const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

    // Handle ISO date-only strings (YYYY-MM-DD) directly to avoid UTC timezone off-by-one shift
    const isoDateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
    if (isoDateOnlyMatch) {
        const year = parseInt(isoDateOnlyMatch[1], 10);
        const monthIndex = parseInt(isoDateOnlyMatch[2], 10) - 1;
        const day = parseInt(isoDateOnlyMatch[3], 10);
        if (monthIndex >= 0 && monthIndex < 12) {
            return (
                <span className='font-semibold'>
                    {`${day} ${monthNames[monthIndex]} ${year}`}
                </span>
            );
        }
    }

    const parsedDate = new JSDate(date);

    if (isNaN(parsedDate.getTime())) {
        const dateSplit = date.split(' ')
        if (dateSplit.length < 4) {
            return <span className='font-semibold'>{dateSplit[0]}</span>
        }
        return (
            <span className='font-semibold'>
                {dateSplit[2] + ' ' + dateSplit[1].toLowerCase() + ' ' + dateSplit[3]}
            </span>
        )
    }

    const day = parsedDate.getDate();
    const month = monthNames[parsedDate.getMonth()];
    const year = parsedDate.getFullYear();

    return (
        <span className='font-semibold'>
            {`${day} ${month} ${year}`}
        </span>
    )
}
