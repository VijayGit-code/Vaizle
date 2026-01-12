function solution(D) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    
    const dayMap = {
        0: "Sun",
        1: "Mon",
        2: "Tue",
        3: "Wed",
        4: "Thu",
        5: "Fri",
        6: "Sat"
    };

  
    const result = {};
    for (const date in D) {
        const dayIndex = new Date(date).getDay();
        const dayName = dayMap[dayIndex];
        result[dayName] = (result[dayName] || 0) + D[date];
    }

    
    for (let i = 0; i < days.length; i++) {
        if (!(days[i] in result)) {
            let prev = i - 1;
            let next = i + 1;

            while (!(days[(prev + 7) % 7] in result)) prev--;
            while (!(days[next % 7] in result)) next++;

            const prevDay = days[(prev + 7) % 7];
            const nextDay = days[next % 7];

            result[days[i]] = Math.floor(
                (result[prevDay] + result[nextDay]) / 2
            );
        }
    }

    return result;
}



function assertEqual(actual, expected, testName) {
    const a = JSON.stringify(actual);
    const e = JSON.stringify(expected);
    console.log(testName, a === e ? "PASS" : `FAIL\nExpected: ${e}\nGot: ${a}`);
}


assertEqual(
    solution({
        "2020-01-01": 4,
        "2020-01-02": 4,
        "2020-01-03": 6,
        "2020-01-04": 8,
        "2020-01-05": 2,
        "2020-01-06": 6,
        "2020-01-07": 2,
        "2020-01-08": 2
    }),
    { Mon: 6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 },
    "Test Case 1"

);
assertEqual(
    solution({
        "2020-01-01": 6,
        "2020-01-04": 12,
        "2020-01-05": 14,
        "2020-01-06": 2,
        "2020-01-07": 4
    }),
    { Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14 },
    "Test Case 2"
);
