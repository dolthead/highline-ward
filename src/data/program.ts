import { sundate, isDecember } from './sundate';

export const data: any = {
    image: isDecember
        ? { url: '/assets/maryjesus.jpeg', description: 'Mary holding baby Jesus' }
        : { url: '/assets/Christus.png', description: 'Statue of Christ' },
          // : { url: '/assets/ChristPraying.png', description: 'Christ Kneeling in Prayer' },
    // unitName: 'Payson Canyon Stake Conference',
    unitName: 'Highline Ward',
    // meetingName: 'General Session',
    meetingName: 'Sacrament Meeting',
    meetingDate: sundate,
    // time: '10:00am',
    time: '10:30am',
    // holiday: 'Easter Service',
    // holiday: 'Ward Conference',
    holiday: 'Christmas Program',
    // isStakeConference: true,
    // isTestimonyMeeting: true,
    // isPrimaryProgram: true,
    // showLingerLonger: true,
    // happyDay: "☆ Happy Easter Week! ☆",
    // happyDay: "♡ Happy Mother's Day! ♡",
    // happyDay: "♡ Happy Father's Day! ♡",
    // happyDay: "☆ Happy Pioneer Day! ☆",
    // happyDay: "♡ So many missionaries coming and going this month! ♡",
    // happyDay: "☆ Happy Thanksgiving! ☆",
    happyDay: "☆ Merry Christmas! ☆",
    // happyDay: "☆ Happy New Year! ☆",
    // showTithingDeclarations: true,

    presidingName: 'Bishop Ryley Enz',
    // presidingName: 'Brother John Harmon',
    // presidingName: 'Brother Ben Cook',
    // presidingName: 'President Jothathan Young',
    // presidingName: 'President Tim Clayson',
    // presidingName: 'President Matthew Hinton',

    // conductingName: 'Bishop Ryley Enz',
    // conductingName: 'Brother John Harmon',
    conductingName: 'Brother Ben Cook',

    // choristerName: 'Tiffany Sackley',
    choristerName: 'Brother Mike Lambert',
    // organistName: 'Sister Kaylene DeMasi',
    organistName: 'Sister Shellie Vanfleet',
    // organistName: 'Sister Mary Preece',

    openingHymn: 212,
    sacramentHymn: 184,
    // intermediateHymn: 205,
    closingHymn: 201,

    invocationName: 'Sister Lorna Rosenstein',
    benedictionName: 'Sister Brooke Porter',

    // youthSpeakers: [
    //     { name: 'Kylie Bingham' },
    //     { name: 'Carter Bingham' },
    // ],

    speakers: [
        [ // group 1, before the rest hymn
            // { name: 'Brother Dan Davis', calling: 'Stake Assistant Executive Secretary' },
        ],
        [ // group 2, after the rest hymn
            // { name: 'Brother Angel Valdez', calling: 'Stake High Councilor' },
        ],
    ],
    
    // musicNumber: { label: 'Women\'s Choir', title: `Gesu, Bambino`, credits: 'Dir. by Brother Mike Lambert, Accomp. by Sister Shellie Vanfleet' },
    // musicNumber: { label: 'Musical Number', title: `Called to Stay`, credits: 'A Women\'s Quintet, Accompanied by Sister Camille Uribe' },
    // musicNumber: { label: 'Musical Number', title: 'This Little Light of Mine', credits: 'Creviston and Ainsworth Families, accomp. by Sister Kaylene DeMasi', },
    // musicNumber: { label: 'Primary Musical Number', title: 'I Will Be Valiant', credits: 'Dir. by Sister Hale & Sister Harmon, Accomp. by Sister Deveraux', },
    // musicNumber: { label: 'Young Women Musical Number', title: 'Walk With Me', credits: 'Accomp. by Sister Kaylene DeMasi', },

    musicNumbers: [
        { label: 'Christmas Story Narrators', title: 'Brother & Sister Ainsworth', credits: null },
        { label: 'Choir Number', title: 'Good Christian Men Rejoice', credits: 'Dir. by Brother Lambert, Accomp. by Sister Vanfleet' },
        { label: 'Men\'s Trio', title: '1211 Oh Come, Oh Come, Emmanuel', credits: '' },
        { hymn: 205 },
        { hymn: 213 },
        { hymn: 203 },
        { hymn: 206 },
        { label: 'Primary Number', title: 'The Shepherd\'s Carol', credits: 'Dir. by Sister Hale, Accomp. by Sister Deveraux' },
        { hymn: 1208 },
        { hymn: 204 },
        { hymn: 210 },
        { label: 'Closing Remarks', title: 'Bishop Ryley Enz', credits: null },
    ],
};
