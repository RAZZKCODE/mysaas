const fs = require('fs');

const rawData = `02/01/2026	(Cortex) 29.12.2025 to 2.01.2026 Reel links	CORTEX ADS	1646	0.2	329.2	Paid✅
02/01/2026	(Advance Media) 29.12.2025 to 2.01.2026 Reel Links 	Advance	1058	0.2	211.6	Paid✅
02/01/2026	29- 2 jan 4rabet total working pages -1	adssin28@gmai.com	2079	0.2	415.8	Paid✅
04/01/2026	WEEK 53	Advance Week 1	46665	0.2	8300	Paid✅
05/01/2026	cortex (29-2) reel link 	CORTEX ADS	2600	0.2	500	Paid✅
10/01/2026	https://docs.google.com/spreadsheets/d/1FjLJWEn-NG-OdvbLKOcCV8GAs78TNvbybi6-m0UoYSE/edit?gid=2113616826#gid=2113616826	Cortex	3690	0.2	738	Paid✅
10/01/2026	5-9 jan 4rabet reels links sheet 	Advance	4800	0.2	960	Paid✅
10/01/2026	WEEK 2	Advance Week 2	48000	0.2	9600	Paid✅
11/01/2026	Sunday counting mixed (5-9)	Advance	12000	0.2	2400	Paid✅
14/01/2026	fun88	Vk Media 		0.3	1100	Paid✅
17/01/2026	11.01 to 16.01 Cortex Reel Link's	CORTEX ADS	4000	0.2	800	Paid✅
17/01/2026	11-17 jan 4rabet total working pages 	Advance	3600	0.2	720	Paid✅
17/01/2026	WEEK 3	Advance Week 3	64943	0.2	11980	Paid✅
18/01/2026	Sunday Counting (11-17) mixed	Advance	12600	0.2	2520	Paid✅
24/01/2026	18.01 to 24.01 Reel Link's Sheet	CORTEX ADS	3900	0.2	780	Paid✅
24/01/2026	17-23 jan 4rabet total working pages 	Advance	3150	0.2	630	Paid✅
24/01/2026	Week 4	Advance Week 4	73300	0.2	13660	Paid✅
24/01/2026	fun88	VK MEDIA 		0.3	867	Paid✅
24/01/2026	Untitled spreadsheet-17	CS MEDIA		0.2	1000	Paid✅
24/01/2026	DOC-20260124-WA0242	CS MEDIA		0.2	4860	Paid✅
25/01/2025	18.24 jan 4rabet reel links sheet 	Advance	4700	0.2	940	Paid✅
25/01/2025	fb adavance	Advance	1250	0.2	250	Paid✅
30/01/2026	25-30 jan 4rabet total working pages 	Advance	3300	0.2	660	Paid✅
31/01/2026	25.01 to 31.01 Reel Link's	Advance	3900	0.2	780	Paid✅
31/01/2026	WEEK 5	Advance Week 5	52000		9400	Paid✅
01/02/2026	25 jan... 30jan reel links 	Advance	8000	0.2	1600	Paid✅
01/02/2026	Facebook (week 5) counting sheet	Advance	1500	0.2	300	Paid✅
07/02/2026	1st to 7th Feb Reel Link's	Advance	5000	0.2	1000	Paid✅
07/02/2026	(Week 6) Advance Media Counting	Advance Week 6	40000		7500	Paid✅
08/02/2026	Cortex (Week 6)	Cortex (Week 6)	8300	0.2	1660	Paid✅
08/02/2026	Fb (Week 6)	Advance	1200	0.2	240	Paid✅
08/02/2026	fun88	Vk Media 		0.3	1200	Paid✅
14/02/2026	8th to 14th Feb Reel Link's	Advance	7200	0.2	1440	Paid✅
14/02/2026	WEEK 7	Advance Week 7	40000	0.2	7500	Paid✅
15/02/2026	8.13feb reel links 	Advance	950	0.2	190	Paid✅
15/02/2026	Week 7th CORTEX reel link 	CORTEX ADS	1000	0.2	200	Paid✅
15/02/2026	8th to 14th Feb Reel Link's	Advance Cortex	7200	0.2	1440	Paid✅
16/02/2026	Fb links (week 7)	Advance FB	1300	0.2	260	Paid✅
21/02/2026	15th to 21st Feb Reel Link's	Advance Cortex	6100	0.2	1220	Paid✅
21/02/2026	1xbet 18-21 Feb (Week 1) 	1xbet 18-21 Feb (Week 1) 	600	0.2	120	Paid✅
21/02/2026	WEEK 8 4rabet 15-21 	Advance Week 8	42000	0.2	8000	Paid✅
22/02/2026	Cortex (week 8)	Cortex (week 8)	2200	0.2	440	Paid✅
22/02/2026	Fb (Week 8)	Fb (Week 8)	1300	0.2	260	Paid✅
28/02/2026	22.02 to 28.02 Reel Link's Sheet	22.02 to 28.02 Reel Link's Sheet	6200	0.2	1240	Paid✅
28/02/2026	WEEK 9	Advance Week 9	51300	0.2	10260	Paid✅
01/03/2026	Primeads (week 9)	Primeads	1150	0.2	230	Paid✅
01/03/2026	Cortex (week 9)	Cortex	4750	0.2	950	Paid✅
01/03/2026	Fb (Week 9)	Fb (Week 9)	1500	0.2	300	Paid✅
07/03/2026	1.03-7.03 Reel Link's Sheet Week 10	CORTEX ADS	4900	0.2	980	Paid✅
07/03/2026	WEEK 10	Advance Week 10	57000	0.2	11400	Paid✅
07/03/2026	1.6march reel links 4rabet   primads	primads	1350	0.2	270	Paid✅
07/03/2026	Week 10th Cortex Ads Reel Links2	 Cortex week 10  2	4600	0.2	920	Paid✅
07/03/2026	Fb (week 10)	Fb (week 10)	1350	0.2	270	Paid✅
12/03/2026	Full data work	hipe look	2700	0.3	810	Paid✅
12/03/2026	Normal work	hipe look	4500	0.3	1350	Paid✅
12/03/2026	check 11Payment Sheet	hipe look	5550	0.3	1665	Paid✅
14/03/2026	8.03 to 14.03 Reel Link's (Week 11) 	8.03 to 14.03 Reel Link's (Week 11) 	4450	0.2	890	Paid✅
15/03/2026	WEEK 11	Advance Week 11	57000	0.2	11400	Paid✅
16/03/2026	8.13 march reel links working 4ra....	Advance	1700	0.2	340	Paid✅
16/03/2026	Week 11th CORTEX ADS	CORTEX ADS	3300	0.2	660	Paid✅
16/03/2026	Fb (Week 11)	Fb (Week 11)	1100	0.2	220	Paid✅
16/03/2026	Copy of copy Normal Data Sheet - 15 March, 23:18	hipe look	7550	0.3	2265	Paid✅
16/03/2026	Copy of Full Data Work Copy Sheet 	hipe look	4600	0.3	1380	Paid✅
17/03/2026	1xbet Reel	 Advance 1xbet	1400	0.2	280	Paid✅
21/03/2026	DOC-20260320-WA0035	Abrar	6500	0.3	1950	Paid✅
21/03/2026	15.03 to 21.03 Reel Link's (Week 12) 	CORTEX ADS	5900	0.2	1180	Paid✅
21/03/2026	WEEK 12	Advance Week 12	34950	0.2	6990	Paid✅
22/03/2026	15.20march 4rab... reel links 	Advance	700	0.2	140	Paid✅
22/03/2026	1xbet counting	Advance 1xbet	1100	0.2	220	Paid✅
23/03/2026	Fb links (week 12)	Advance fb week 12	1500	0.2	300	Paid✅
24/03/2026	Week 12th Cortex ads Reel Link 	Week 12th Cortex ads Reel Link 	2100	0.2	420	Paid✅
25/03/2026	Logo X Aditya ( eagle ads tech) 	abrar	8000	0.3	2400	Paid✅
28/03/2026	22.03 to 28.03 Reel Link's Week 14	Advance	4500	0.2	900	Paid✅
28/03/2026	WEEK 13	Advance Week 13	29600	0.2	5920	Paid✅
29/03/2026	22.27march reel links 	primads	800	0.2	160	Paid✅
29/03/2026	Fb (week 13) 	Fb (Week 13)	1700	0.2	340	Paid✅
29/03/2026	Week 13th reel link cortex	CORTEX ADS	2100	0.2	420	Paid✅
01/04/2026	GOLDEN MEDIA { DAY - 1,2,3 } REELS LINK 🖇️	GOLDEN MEDIA	460	0.2	100	Paid✅
04/04/2026	29.03 to 4.04 (Week 14th) 		4400	0.2	880	Paid✅
04/04/2026	4rabet 29-4 (Week 14) Advance media counting	Advance Week 14	31600	0.2	6320	Paid✅
05/04/2026	29.3april  reel links 	primads	500	0.2	100	Paid✅
05/04/2026	Fb (WEEK 14)	Fb (Week 14)	1150	0.2	230	Paid✅
11/04/2026	5.04 to 9.04 Week 15 Reel Link's (1)		2750	0.2	550	Paid✅
11/04/2026	WEEK 15	Advance Week 15	28800	0.2	5760	Paid✅
11/04/2026	Fb  (Week 15)	Fb (Week 15)	1660	0.2	330	Paid✅
12/04/2026	5.9reel links 4rabet 	Advance	980	0.2	196	Paid✅
12/04/2026	Cortex (WEEK 15)	CORTEX ADS	500	0.2	100	Paid✅
12/04/2026	Funcrash (2nd week) all categories counting	Advance	2200	0.2	440	Paid✅
12/04/2026	Funcrash (2nd week) cricket category counting	Advance	3390	0.2	678	Paid✅
14/04/2026	Untitled 	CS Media	10600	0.2	2120	Paid✅
15/04/2026	FUN88 8 to 15 ❤️	VK Media		0.2	1000	Paid✅
15/04/2026	FAME7 VIEWS COUNTING	hipe look	5000	0.3	1500	Paid✅
17/04/2026	10.04 to 16.04 Week 16 Reel Link's	CORTEX ADS	3500	0.2	700	Paid✅
17/04/2026	WEEK 16	Advance Week 16	30100	0.2	6020	Paid✅
18/04/2026	Fb (Week 16)	Fb (Week 16)	1900	0.2	380	Paid✅
18/04/2026	10.16 april reel links 4rabet 	primads	1900	0.2	380	Paid✅
19/04/2026	Logo X Aditya ( eagle ads tech)  (2)	Abrar Shaikh	3700	0.3	1110	Paid✅
19/04/2026	DOC-20260419-WA0035	Abrar Shaikh	4300	0.3	1290	Paid✅
19/04/2026	FAME7 ALL DATA 	hipe look	7500	0.3	2250	Paid✅
	Untitled spreadsheet	Abrar Shaikh	5300	0.3	1590	Paid✅
24/04/2026	17.04 to 23.04 Week 17 Reel Link's		2700	0.2	540	Paid✅
24/04/2026	WEEK 17	Advance Week 17	21200	0.2	4240	Paid✅
24/04/2026	Copy of Reels Checking Sheet	hipe look	10000	0.3	3000	Paid✅
24/04/2026	aaa	Krishna		0.2	660	Paid✅
25/04/2026	20-24.04.2026 500Links	Advance Abhi Likes Count	17000	0.2	3400	Paid✅
	Fb links (week 17)		1650	0.2	330	Paid✅
01/05/2026	24.04 to 30.04 Reel Link's 	CORTEX ADS	2000	0.2	400	Paid✅
02/05/2026	WEEK 18	Advance Week 18	20000	0.2	4000	Paid✅
02/05/2026	24.30april reel links 	primads	200	0.2	40	Paid✅
02/05/2026	Fb (Week 18)	Fb (Week 18)	1600	0.2	320	Paid✅
02/05/2026	27-1 advance	Advance Abhi Likes Count	17000	0.2	3400	Paid✅`;

const userId = '172410f2-6c68-4033-b560-0be7fbac3da1';

function escape(str) {
  if (!str) return "''";
  return "'" + String(str).replace(/'/g, "''") + "'";
}

const lines = rawData.split('\n');
let lastDate = '2026-04-19';

let sql = "INSERT INTO public.entries (user_id, entry_date, source_url, client_name, total_reels, rate, revenue, payment_status) VALUES\n";

const values = [];

lines.forEach((line) => {
  if (!line.trim()) return;
  const parts = line.split('\t').map(s => s.trim());
  let dateStr = parts[0];
  let source = parts[1];
  let client = parts[2];
  let reels = parts[3];
  let rate = parts[4];
  let revenue = parts[5];
  let status = parts[6];
  
  if (dateStr && dateStr.includes('/')) {
    const [d, m, y] = dateStr.split('/');
    lastDate = (y.length === 2 ? '20'+y : y) + '-' + m.padStart(2, '0') + '-' + d.padStart(2, '0');
  } else if (!dateStr && parts.length > 3) {
    status = revenue;
    revenue = rate;
    rate = reels;
    reels = client;
    client = source;
    source = '';
  }

  if (!reels) {
     if (revenue && rate) {
       reels = Math.round(Number(revenue) / Number(rate)).toString();
     } else {
       reels = '1';
     }
  }
  
  if (!rate) {
     if (revenue && reels) {
       rate = (Number(revenue) / Number(reels)).toFixed(2);
     } else {
       rate = '0.2';
     }
  }

  if (lastDate.startsWith('2025')) {
    lastDate = lastDate.replace('2025', '2026');
  }

  if (!client) client = 'Unknown Client';
  const cleanStatus = (status || '').includes('Paid') ? 'Paid' : 'Pending';
  
  values.push("  (" + escape(userId) + ", " + escape(lastDate) + ", " + escape(source) + ", " + escape(client) + ", " + reels + ", " + rate + ", " + revenue + ", " + escape(cleanStatus) + ")");
});

sql += values.join(',\n') + ';';

fs.writeFileSync('C:\\\\Users\\\\Rajveer\\\\Desktop\\\\mysaas\\\\backend\\\\dump.sql', sql);
console.log('Done writing ' + values.length + ' rows.');
