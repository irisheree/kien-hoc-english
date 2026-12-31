/* Kho Ngữ pháp & Ngân hàng 200 câu/chuyên đề cho Kiến Học English */
window.KH_NP = [
  {
    id: 'pp',
    title: 'Present Perfect Tense (Hiện tại hoàn thành)',
    lessons: [
      {
        t: '1. Cấu trúc, Rút gọn & Câu hỏi',
        tag: 'Cốt lõi',
        html: `<p><b>Công thức:</b> <code>S + have / has (+ not) + V3 (Past Participle)</code></p>
        <ul>
          <li><b>Khẳng định:</b> Judy <b>has traveled</b> all over the world. · They <b>have met</b> friends from other cultures.</li>
          <li><b>Phủ định:</b> Joe <b>has not (hasn't) visited</b> every country.</li>
          <li><b>Rút gọn:</b> <code>I've / You've / We've / They've / He's / She's / It's + V3</code> · <code>haven't / hasn't + V3</code></li>
          <li><b>Câu hỏi:</b> <code>Have / Has + S + V3?</code> → <i>Yes, S + have/has.</i> / <i>No, S + haven't/hasn't.</i></li>
        </ul>
        <p class="np-tip"><b>⚠️ Bẫy hay sai:</b> <code>He's worked</code> = <i>He <b>has</b> worked</i> (khác <code>He's working</code> = <i>He is working</i>).<br>
        Hỏi <b>bao lâu</b> dùng <code>How long have/has + S + V3?</code> · Hỏi <b>khi nào</b> bắt buộc dùng <code>When did + S + V1?</code></p>`
      },
      {
        t: '2. Hai cách dùng cốt lõi: Quá trình vs. Trải nghiệm',
        tag: 'Cốt lõi',
        html: `<ul>
          <li><b>Có <code>for / since</code> → Nhấn mạnh quá trình (Duration):</b> bắt đầu trong quá khứ và vẫn kéo dài đến hiện tại.<br>
            VD: <i>I <b>have lived</b> in Irvine <b>since 2013</b>.</i></li>
          <li><b>Không có <code>for / since</code> → Nhấn mạnh trải nghiệm (Experience):</b> đã từng xảy ra trước hiện tại, không nêu rõ lúc nào.<br>
            VD: <i>I <b>have lived</b> in Italy.</i></li>
        </ul>`
      },
      {
        t: '3. SINCE vs. FOR (+ Bẫy mệnh đề sau SINCE)',
        tag: 'Hay thi',
        html: `<table class="np-tbl">
          <thead><tr><th>SINCE + Mốc bắt đầu</th><th>FOR + Khoảng thời gian</th></tr></thead>
          <tbody>
            <tr><td>Năm: <code>since 1940, 2005</code></td><td>Số ít: <code>for a day, a week, a month, a year</code></td></tr>
            <tr><td>Mùa / Tháng / Thứ: <code>since winter, March, Monday</code></td><td>Số đếm: <code>for 2 days, 3 weeks, 10 years</code></td></tr>
            <tr><td>Mốc gần: <code>since last week / month / year</code></td><td>Từ chỉ lượng: <code>for many years, a long time</code></td></tr>
            <tr><td><b>Mệnh đề quá khứ:</b> <code>since + S + V2</code></td><td><i>Không dùng <code>for</code> với mệnh đề!</i></td></tr>
          </tbody>
        </table>
        <p class="np-tip"><b>⚠️ Bẫy sau <code>since</code>:</b> Sau <code>since</code> luôn chia <b>Quá khứ đơn (V2)</b> → ✅ <i>since we <b>met</b> in 2020</i> (❌ <s>since we have met</s>).</p>`
      },
      {
        t: '4. Present Perfect vs. Past Simple',
        tag: 'Rất hay nhầm',
        html: `<table class="np-tbl">
          <thead><tr><th>Past Simple (V2)</th><th>Present Perfect (have/has + V3)</th></tr></thead>
          <tbody>
            <tr><td><b>Specified time</b>: <i>in 2014, yesterday, 2 days ago</i></td><td><b>Unspecified time</b>: <i>many times, before, ever, never</i></td></tr>
            <tr><td><b>Finished time</b>: <i>I <b>drank</b> two lassi this morning.</i> (nói lúc tối)</td><td><b>Unfinished time</b>: <i>I <b>have drunk</b> two lassi this morning.</i> (vẫn đang sáng)</td></tr>
          </tbody>
        </table>
        <p style="margin-top:8px">✅ <i>Judy <b>visited</b> Thailand in 2014.</i> · ❌ <s>Judy has visited Thailand in 2014.</s> · ✅ <i>Judy <b>has visited</b> Thailand many times.</i></p>`
      },
      {
        t: '5. Trạng từ: Ever · Never · Yet · Already · Just · Still',
        tag: 'Đầy đủ',
        html: `<table class="np-tbl">
          <thead><tr><th>Từ</th><th>Vị trí &amp; Loại câu</th><th>Nghĩa</th></tr></thead>
          <tbody>
            <tr><td><b>ever</b></td><td>Câu hỏi: <code>Have/Has + S + ever + V3?</code></td><td>Đã từng</td></tr>
            <tr><td><b>never</b></td><td>Khẳng định mang nghĩa phủ định (<b>cấm</b> dùng chung <code>not</code>)</td><td>Chưa bao giờ</td></tr>
            <tr><td><b>yet</b></td><td>Cuối câu hỏi &amp; câu phủ định</td><td>Chưa xong (tin sẽ làm)</td></tr>
            <tr><td><b>already</b></td><td>Giữa <code>have/has</code> &amp; <code>V3</code> HOẶC cuối câu</td><td>Đã xong rồi</td></tr>
            <tr><td><b>just</b></td><td>Giữa <code>have/has</code> &amp; <code>V3</code></td><td>Vừa mới</td></tr>
            <tr><td><b>still</b></td><td>Đứng <b>trước</b> <code>haven't / hasn't</code></td><td>Vẫn chưa (sốt ruột)</td></tr>
          </tbody>
        </table>`
      },
      {
        t: '6. Bổ sung hay thi: Been to / Gone to / Been in & First time',
        tag: 'IELTS',
        html: `<ul>
          <li><b><code>have been to</code></b> = đã đi và đã về · <b><code>have gone to</code></b> = đã đi và vẫn ở đó · <b><code>have been in</code></b> = đã ở đó được 1 khoảng thời gian.</li>
          <li><code>This is the first / second time + S + have/has + V3</code> (VD: <i>This is the first time I <b>have driven</b> a car.</i>)</li>
          <li><code>So sánh nhất + (that) + S + have/has + ever + V3</code> (VD: <i>It's the hardest exam I <b>have ever taken</b>.</i>)</li>
        </ul>`
      }
    ],
    exercises: [
      /* ===== 1. FORM, S-V AGREEMENT & CONTRACTIONS (20 câu: 14 MC + 6 Fill) ===== */
      { id: 'pp_001', type: 'mc', q: 'Judy ___ all over the world for her photography work.', opts: ['have traveled', 'has traveled', 'is traveled', 'has travel'], ans: 1, exp: 'Chủ ngữ số ít "Judy" → has + V3 (has traveled).' },
      { id: 'pp_002', type: 'mc', q: 'They ___ many friends from other cultures.', opts: ['has met', 'have meet', 'have met', 'are met'], ans: 2, exp: '"They" + have + V3 của meet (met).' },
      { id: 'pp_003', type: 'mc', q: 'Joe ___ every country in Europe yet.', opts: ['have not visited', 'has not visited', 'has not visit', 'did not visited'], ans: 1, exp: 'Phủ định ngôi thứ 3 số ít: has not visited.' },
      { id: 'pp_004', type: 'mc', q: 'What does "She\'s finished her homework" mean?', opts: ['She is finished her homework.', 'She has finished her homework.', 'She was finished her homework.', 'She does finished her homework.'], ans: 1, exp: '"\'s" + V3 chủ động (finished) là viết tắt của "has".' },
      { id: 'pp_005', type: 'mc', q: 'What does "He\'s writing an email" mean?', opts: ['He has writing an email.', 'He is writing an email.', 'He was writing an email.', 'He has written an email.'], ans: 1, exp: '"\'s" + V-ing là viết tắt của "is" (Hiện tại tiếp diễn).' },
      { id: 'pp_006', type: 'mc', q: 'Neither of my brothers ___ abroad before.', opts: ['have traveled', 'has traveled', 'has travel', 'travel'], ans: 1, exp: '"Neither of + danh từ số nhiều" chuẩn học thuật chia động từ số ít → has traveled.' },
      { id: 'pp_007', type: 'mc', q: 'Everyone in the class ___ the assignment on time.', opts: ['have submitted', 'has submitted', 'are submitted', 'has submit'], ans: 1, exp: 'Đại từ bất định "Everyone" luôn chia số ít → has submitted.' },
      { id: 'pp_008', type: 'mc', q: 'The news about the scholarship ___ everyone excited.', opts: ['have made', 'has made', 'has make', 'have make'], ans: 1, exp: '"The news" là danh từ không đếm được (số ít) → has made.' },
      { id: 'pp_009', type: 'mc', q: 'My family and I ___ to renovate the kitchen.', opts: ['has decided', 'have decided', 'have decide', 'are decide'], ans: 1, exp: 'Chủ ngữ số nhiều "My family and I" → have decided.' },
      { id: 'pp_010', type: 'mc', q: '"Has the train arrived?" — "No, it ___."', opts: ["haven't", "hasn't", "didn't", "isn't"], ans: 1, exp: 'Câu hỏi bắt đầu bằng "Has it..." → trả lời ngắn "No, it hasn\'t."' },
      { id: 'pp_011', type: 'mc', q: '"Have you packed your bags?" — "Yes, I ___."', opts: ['do', 'did', 'have', 'am'], ans: 2, exp: 'Câu hỏi "Have you..." → trả lời ngắn "Yes, I have."' },
      { id: 'pp_012', type: 'mc', q: 'Nobody ___ the phone since noon.', opts: ['have answered', 'has answered', 'has answer', 'didn\'t answer'], ans: 1, exp: '"Nobody" chia số ít và bản thân đã mang nghĩa phủ định → has answered.' },
      { id: 'pp_013', type: 'mc', q: 'A number of students ___ already registered for the workshop.', opts: ['has', 'have', 'is', 'was'], ans: 1, exp: '"A number of + N số nhiều" (= nhiều sinh viên) chia số nhiều → have.' },
      { id: 'pp_014', type: 'mc', q: 'The number of online learners ___ sharply over the past five years.', opts: ['have increased', 'has increased', 'are increased', 'has increase'], ans: 1, exp: '"The number of + N" (= con số) chia số ít → has increased.' },
      { id: 'pp_015', type: 'fill', q: 'My sister (not / call) ___ me back yet.', hint: 'Phủ định ngôi 3 số ít', ans: ["hasn't called", 'has not called'], exp: 'She/My sister + hasn\'t called.' },
      { id: 'pp_016', type: 'fill', q: 'We (already / book) ___ the hotel rooms.', hint: 'have + already + V3', ans: ['have already booked', "'ve already booked"], exp: 'We have already booked.' },
      { id: 'pp_017', type: 'fill', q: '___ (he / finish) his presentation yet?', hint: 'Câu hỏi ngôi 3 số ít', ans: ['Has he finished'], exp: 'Has + he + finished?' },
      { id: 'pp_018', type: 'fill', q: 'It (not / rain) ___ much this month.', hint: 'Phủ định HTHT', ans: ["hasn't rained", 'has not rained'], exp: 'It hasn\'t rained.' },
      { id: 'pp_019', type: 'fill', q: 'Both of the applicants (pass) ___ the interview.', hint: 'Both = số nhiều', ans: ['have passed', "'ve passed"], exp: 'Both of... chia số nhiều → have passed.' },
      { id: 'pp_020', type: 'fill', q: 'Someone (leave) ___ an umbrella by the door.', hint: 'Someone = số ít, V3 của leave', ans: ['has left', "'s left"], exp: 'Someone + has left (leave – left – left).' },

      /* ===== 2. IRREGULAR V3 IN CONTEXT (35 câu: 20 MC + 15 Fill) ===== */
      { id: 'pp_021', type: 'mc', q: 'Have you ever ___ a camel in the desert?', opts: ['ride', 'rode', 'ridden', 'rided'], ans: 2, exp: 'ride – rode – ridden.' },
      { id: 'pp_022', type: 'mc', q: 'She has ___ three articles for the magazine this month.', opts: ['wrote', 'written', 'write', 'writed'], ans: 1, exp: 'write – wrote – written.' },
      { id: 'pp_023', type: 'mc', q: 'They have ___ to move to a quieter neighborhood.', opts: ['chose', 'choose', 'chosen', 'choosed'], ans: 2, exp: 'choose – chose – chosen.' },
      { id: 'pp_024', type: 'mc', q: 'He has never ___ in front of 500 people before.', opts: ['spoke', 'spoken', 'speak', 'speaked'], ans: 1, exp: 'speak – spoke – spoken.' },
      { id: 'pp_025', type: 'mc', q: 'Oops! I\'ve ___ my favorite coffee mug.', opts: ['broke', 'broken', 'break', 'breaked'], ans: 1, exp: 'break – broke – broken.' },
      { id: 'pp_026', type: 'mc', q: 'Have you ___ all the water in the bottle?', opts: ['drank', 'drunk', 'drink', 'drinked'], ans: 1, exp: 'drink – drank – drunk.' },
      { id: 'pp_027', type: 'mc', q: 'The lake has completely ___ over during the cold spell.', opts: ['froze', 'frozen', 'freeze', 'freezed'], ans: 1, exp: 'freeze – froze – frozen.' },
      { id: 'pp_028', type: 'mc', q: 'She has ___ that song at every family party.', opts: ['sang', 'sung', 'sing', 'singed'], ans: 1, exp: 'sing – sang – sung.' },
      { id: 'pp_029', type: 'mc', q: 'I have ___ across this river twice.', opts: ['swam', 'swum', 'swim', 'swimmed'], ans: 1, exp: 'swim – swam – swum.' },
      { id: 'pp_030', type: 'mc', q: 'The meeting has already ___, so please walk in quietly.', opts: ['began', 'begun', 'begin', 'begined'], ans: 1, exp: 'begin – began – begun.' },
      { id: 'pp_031', type: 'mc', q: 'He has ___ that same leather jacket for ten years.', opts: ['wore', 'worn', 'wear', 'weared'], ans: 1, exp: 'wear – wore – worn.' },
      { id: 'pp_032', type: 'mc', q: 'Someone has ___ my bicycle from the garage!', opts: ['stole', 'stolen', 'steal', 'stealed'], ans: 1, exp: 'steal – stole – stolen.' },
      { id: 'pp_033', type: 'mc', q: 'Have you ___ your keys again?', opts: ['forgot', 'forgotten', 'forget', 'forgetted'], ans: 1, exp: 'forget – forgot – forgotten.' },
      { id: 'pp_034', type: 'mc', q: 'She has ___ a manual car only once in her life.', opts: ['drove', 'driven', 'drive', 'drived'], ans: 1, exp: 'drive – drove – driven.' },
      { id: 'pp_035', type: 'mc', q: 'The children have ___ so tall since last summer!', opts: ['grew', 'grown', 'grow', 'growed'], ans: 1, exp: 'grow – grew – grown.' },
      { id: 'pp_036', type: 'mc', q: 'Have you ever ___ in a helicopter?', opts: ['flew', 'flown', 'fly', 'flied'], ans: 1, exp: 'fly – flew – flown.' },
      { id: 'pp_037', type: 'mc', q: 'The dog has ___ its bone somewhere in the backyard.', opts: ['hid', 'hidden', 'hide', 'hided'], ans: 1, exp: 'hide – hid – hidden.' },
      { id: 'pp_038', type: 'mc', q: 'Prices of apartments have ___ dramatically this year.', opts: ['rose', 'risen', 'rise', 'rised'], ans: 1, exp: 'rise – rose – risen.' },
      { id: 'pp_039', type: 'mc', q: 'I\'ve ___ my jacket on a nail.', opts: ['tore', 'torn', 'tear', 'teared'], ans: 1, exp: 'tear – tore – torn.' },
      { id: 'pp_040', type: 'mc', q: 'He has ___ the team to three consecutive victories.', opts: ['lead', 'led', 'leaded', 'laden'], ans: 1, exp: 'lead – led – led.' },
      { id: 'pp_041', type: 'fill', q: 'I have never (eat) ___ durian before.', hint: 'V3 của eat', ans: ['eaten'], exp: 'eat – ate – eaten.' },
      { id: 'pp_042', type: 'fill', q: 'She has (take) ___ over 200 photos today.', hint: 'V3 của take', ans: ['taken'], exp: 'take – took – taken.' },
      { id: 'pp_043', type: 'fill', q: 'They have (give) ___ us very helpful feedback.', hint: 'V3 của give', ans: ['given'], exp: 'give – gave – given.' },
      { id: 'pp_044', type: 'fill', q: 'We have (know) ___ each other since childhood.', hint: 'V3 của know', ans: ['known'], exp: 'know – knew – known.' },
      { id: 'pp_045', type: 'fill', q: 'Have you (show) ___ your parents the certificate yet?', hint: 'V3 của show', ans: ['shown', 'showed'], exp: 'show – showed – shown.' },
      { id: 'pp_046', type: 'fill', q: 'Someone has (throw) ___ away my old notes.', hint: 'V3 của throw', ans: ['thrown'], exp: 'throw – threw – thrown.' },
      { id: 'pp_047', type: 'fill', q: 'My little sister has (draw) ___ a map of the town.', hint: 'V3 của draw', ans: ['drawn'], exp: 'draw – drew – drawn.' },
      { id: 'pp_048', type: 'fill', q: 'A mosquito has (bite) ___ me three times.', hint: 'V3 của bite', ans: ['bitten'], exp: 'bite – bit – bitten.' },
      { id: 'pp_049', type: 'fill', q: 'The temperature has (fall) ___ below zero tonight.', hint: 'V3 của fall', ans: ['fallen'], exp: 'fall – fell – fallen.' },
      { id: 'pp_050', type: 'fill', q: 'The earthquake has (shake) ___ several buildings in the region.', hint: 'V3 của shake', ans: ['shaken'], exp: 'shake – shook – shaken.' },
      { id: 'pp_051', type: 'fill', q: 'I have already (pay) ___ the electricity bill.', hint: 'V3 của pay', ans: ['paid'], exp: 'pay – paid – paid.' },
      { id: 'pp_052', type: 'fill', q: 'They have (build) ___ two new bridges across the river.', hint: 'V3 của build', ans: ['built'], exp: 'build – built – built.' },
      { id: 'pp_053', type: 'fill', q: 'She has (teach) ___ IELTS for eight years.', hint: 'V3 của teach', ans: ['taught'], exp: 'teach – taught – taught.' },
      { id: 'pp_054', type: 'fill', q: 'He has (bring) ___ his laptop to the café.', hint: 'V3 của bring', ans: ['brought'], exp: 'bring – brought – brought.' },
      { id: 'pp_055', type: 'fill', q: 'Have you (read) ___ the chapter I sent you?', hint: 'V3 của read (viết giống V1, đọc /red/)', ans: ['read'], exp: 'read – read – read.' },

      /* ===== 3. SINCE vs. FOR (+ SINCE + V2) (30 câu: 20 MC + 10 Fill) ===== */
      { id: 'pp_056', type: 'mc', q: 'I have lived in Irvine ___ 2013.', opts: ['for', 'since', 'from', 'in'], ans: 1, exp: '2013 là mốc năm bắt đầu → since.' },
      { id: 'pp_057', type: 'mc', q: 'We haven\'t seen each other ___ ages!', opts: ['since', 'for', 'from', 'during'], ans: 1, exp: '"ages" = khoảng thời gian rất lâu → for.' },
      { id: 'pp_058', type: 'mc', q: 'She has been a vegetarian ___ last spring.', opts: ['for', 'since', 'in', 'from'], ans: 1, exp: '"last spring" là mốc bắt đầu → since.' },
      { id: 'pp_059', type: 'mc', q: 'He has practiced piano ___ two hours every day this week.', opts: ['since', 'for', 'from', 'at'], ans: 1, exp: '"two hours" là khoảng thời gian → for.' },
      { id: 'pp_060', type: 'mc', q: 'They have owned that café ___ February.', opts: ['for', 'since', 'in', 'during'], ans: 1, exp: 'Tên tháng "February" là mốc thời gian → since.' },
      { id: 'pp_061', type: 'mc', q: 'I haven\'t had a day off ___ Monday.', opts: ['for', 'since', 'on', 'from'], ans: 1, exp: 'Thứ trong tuần "Monday" là mốc bắt đầu → since.' },
      { id: 'pp_062', type: 'mc', q: 'She has studied French ___ a year and a half.', opts: ['since', 'for', 'from', 'in'], ans: 1, exp: '"a year and a half" là khoảng thời gian → for.' },
      { id: 'pp_063', type: 'mc', q: 'We have worked together ___ many years.', opts: ['since', 'for', 'from', 'during'], ans: 1, exp: '"many + years" là khoảng thời gian → for.' },
      { id: 'pp_064', type: 'mc', q: 'It hasn\'t snowed here ___ winter 2019.', opts: ['for', 'since', 'in', 'during'], ans: 1, exp: 'Mùa + năm ("winter 2019") là mốc bắt đầu → since.' },
      { id: 'pp_065', type: 'mc', q: 'I\'ve had this headache ___ I woke up.', opts: ['for', 'since', 'when', 'from'], ans: 1, exp: 'Trước mệnh đề quá khứ đơn ("I woke up") → since.' },
      { id: 'pp_066', type: 'mc', q: 'Her English has improved a lot since she ___ to Canada.', opts: ['has moved', 'moved', 'moves', 'is moving'], ans: 1, exp: 'Bẫy sau "since": động từ chia Quá khứ đơn (moved).' },
      { id: 'pp_067', type: 'mc', q: 'I have stayed in touch with Mai ever since we ___ university.', opts: ['have left', 'left', 'leave', 'were leaving'], ans: 1, exp: 'Sau "ever since" dùng Quá khứ đơn (left).' },
      { id: 'pp_068', type: 'mc', q: 'He has been much healthier since he ___ smoking.', opts: ['has quit', 'quit', 'quits', 'is quitting'], ans: 1, exp: 'Sau "since" chia Quá khứ đơn: quit (quit – quit – quit).' },
      { id: 'pp_069', type: 'mc', q: 'How long has it been since you last ___ your grandparents?', opts: ['have visited', 'visited', 'visit', 'had visited'], ans: 1, exp: 'Cấu trúc "It has been + thời gian + since + S + V2" → visited.' },
      { id: 'pp_070', type: 'mc', q: 'They have lived in Hanoi ___ almost a decade, ___ 2016.', opts: ['since / for', 'for / since', 'for / from', 'since / in'], ans: 1, exp: '"almost a decade" = khoảng thời gian (for); "2016" = mốc thời gian (since).' },
      { id: 'pp_071', type: 'mc', q: 'Which phrase takes FOR (not SINCE)?', opts: ['last month', 'ten o\'clock', 'the past three weeks', 'my birthday'], ans: 2, exp: '"the past three weeks" là khoảng thời gian 3 tuần → for the past three weeks.' },
      { id: 'pp_072', type: 'mc', q: 'Which phrase takes SINCE (not FOR)?', opts: ['a couple of days', 'several months', 'I was ten', 'more than an hour'], ans: 2, exp: '"I was ten" là mệnh đề mốc thời gian → since I was ten.' },
      { id: 'pp_073', type: 'mc', q: 'I have known about this secret ___ lunchtime.', opts: ['for', 'since', 'at', 'during'], ans: 1, exp: '"lunchtime" là mốc thời gian → since.' },
      { id: 'pp_074', type: 'mc', q: 'She has been waiting at the gate ___ forty minutes.', opts: ['since', 'for', 'from', 'in'], ans: 1, exp: '"forty minutes" là khoảng thời gian → for.' },
      { id: 'pp_075', type: 'mc', q: 'We haven\'t heard a single word from him ___ he left the company.', opts: ['for', 'since', 'during', 'from'], ans: 1, exp: 'Trước mệnh đề "he left the company" → since.' },
      { id: 'pp_076', type: 'fill', q: 'She has lived in Hue ___ 2015. (for / since)', hint: 'Mốc năm', ans: ['since'], exp: 'Năm cụ thể → since.' },
      { id: 'pp_077', type: 'fill', q: 'I haven\'t eaten fast food ___ six months. (for / since)', hint: 'Khoảng thời gian', ans: ['for'], exp: '6 tháng là khoảng thời gian → for.' },
      { id: 'pp_078', type: 'fill', q: 'He has worked here ___ last August. (for / since)', hint: 'last + tháng', ans: ['since'], exp: 'last + tháng/năm/tuần → since.' },
      { id: 'pp_079', type: 'fill', q: 'They have been friends ___ a long time. (for / since)', hint: 'Khoảng thời gian', ans: ['for'], exp: 'a long time → for.' },
      { id: 'pp_080', type: 'fill', q: 'I\'ve loved jazz ___ I was a teenager. (for / since)', hint: 'Mệnh đề quá khứ', ans: ['since'], exp: 'Trước mệnh đề quá khứ → since.' },
      { id: 'pp_081', type: 'fill', q: 'We have lived here since my dad (get) ___ this job.', hint: 'Động từ sau since chia QKĐ', ans: ['got'], exp: 'Sau since chia Quá khứ đơn: got.' },
      { id: 'pp_082', type: 'fill', q: 'He hasn\'t played tennis since he (injure) ___ his knee.', hint: 'Động từ sau since chia QKĐ', ans: ['injured'], exp: 'Sau since chia Quá khứ đơn: injured.' },
      { id: 'pp_083', type: 'fill', q: 'It has been five years since we last (meet) ___.', hint: 'Động từ sau since chia QKĐ', ans: ['met'], exp: 'Sau since chia Quá khứ đơn: met.' },
      { id: 'pp_084', type: 'fill', q: 'She has kept a diary ___ a whole decade. (for / since)', hint: '1 thập kỷ = khoảng thời gian', ans: ['for'], exp: 'a whole decade → for.' },
      { id: 'pp_085', type: 'fill', q: 'The shop has been closed ___ Wednesday. (for / since)', hint: 'Thứ trong tuần', ans: ['since'], exp: 'Thứ trong tuần → since.' },

      /* ===== 4. PRESENT PERFECT vs. PAST SIMPLE (35 câu: 25 MC + 10 Fill) ===== */
      { id: 'pp_086', type: 'mc', q: 'Judy ___ Thailand in 2014.', opts: ['has visited', 'visited', 'visits', 'is visiting'], ans: 1, exp: '"in 2014" là thời điểm quá khứ xác định → Past Simple (visited).' },
      { id: 'pp_087', type: 'mc', q: 'Judy ___ Thailand many times.', opts: ['visited', 'has visited', 'visits', 'was visiting'], ans: 1, exp: 'Không nêu mốc thời gian cụ thể ("many times") → Present Perfect (has visited).' },
      { id: 'pp_088', type: 'mc', q: 'It is 9:00 PM. "I ___ two mango lassis this morning."', opts: ['have drunk', 'drank', 'drink', 'have been drinking'], ans: 1, exp: 'Đã 9 giờ tối → "this morning" đã kết thúc (finished time) → drank.' },
      { id: 'pp_089', type: 'mc', q: 'It is 10:00 AM. "I ___ two mango lassis this morning."', opts: ['drank', 'drink', 'have drunk', 'was drinking'], ans: 2, exp: 'Vẫn đang buổi sáng (unfinished time) → have drunk.' },
      { id: 'pp_090', type: 'mc', q: 'I ___ my keys five minutes ago, and now I can\'t find them!', opts: ['have had', 'had', 'have', 'was having'], ans: 1, exp: 'Có "five minutes ago" (mốc quá khứ xác định) → Past Simple (had).' },
      { id: 'pp_091', type: 'mc', q: 'Look! I ___ my hair — do you like it?', opts: ['cut', 'have cut', 'was cutting', 'had cut'], ans: 1, exp: 'Kết quả rõ ràng ở hiện tại (không nêu lúc cắt) → have cut.' },
      { id: 'pp_092', type: 'mc', q: 'My grandfather ___ in Hanoi for 40 years before he retired to Da Lat.', opts: ['has worked', 'worked', 'has been working', 'works'], ans: 1, exp: 'Khoảng thời gian 40 năm ĐÃ KẾT THÚC trước khi nghỉ hưu → Past Simple (worked).' },
      { id: 'pp_093', type: 'mc', q: 'Mozart ___ more than 600 pieces of music.', opts: ['has composed', 'composed', 'composes', 'has been composing'], ans: 1, exp: 'Mozart đã qua đời (finished life) → Past Simple (composed).' },
      { id: 'pp_094', type: 'mc', q: 'My favorite author is still active; she ___ twelve novels so far.', opts: ['wrote', 'has written', 'writes', 'was writing'], ans: 1, exp: 'Tác giả vẫn còn viết + "so far" (chưa kết thúc) → has written.' },
      { id: 'pp_095', type: 'mc', q: 'Did you watch the match last night? — Yes, I ___ it with my friends.', opts: ['have watched', 'watched', 'watch', 'have been watching'], ans: 1, exp: '"last night" là thời gian đã kết thúc → watched.' },
      { id: 'pp_096', type: 'mc', q: 'I ___ to the gym three times this week, and it\'s only Thursday.', opts: ['went', 'have been', 'go', 'was going'], ans: 1, exp: '"this week" chưa kết thúc (mới thứ Năm) → have been.' },
      { id: 'pp_097', type: 'mc', q: 'I ___ to the gym three times last week.', opts: ['have been', 'went', 'have gone', 'go'], ans: 1, exp: '"last week" đã kết thúc → went.' },
      { id: 'pp_098', type: 'mc', q: 'I\'m sorry, I ___ your name. Could you tell me again?', opts: ['forgot', 'have forgotten', 'forget', 'am forgetting'], ans: 1, exp: 'Hành động dẫn đến tình huống hiện tại (giờ không nhớ) → have forgotten.' },
      { id: 'pp_099', type: 'mc', q: 'We ___ a great dinner at that Italian restaurant on Friday.', opts: ['have had', 'had', 'have', 'are having'], ans: 1, exp: '"on Friday" (thứ Sáu vừa rồi — mốc xác định) → had.' },
      { id: 'pp_100', type: 'mc', q: 'Technology ___ the way people communicate over the last twenty years.', opts: ['changed', 'has changed', 'changes', 'was changing'], ans: 1, exp: '"over the last twenty years" (kéo dài tới hiện tại) → has changed.' },
      { id: 'pp_101', type: 'mc', q: 'Who ___ the telephone? — Alexander Graham Bell.', opts: ['has invented', 'invented', 'invents', 'has been inventing'], ans: 1, exp: 'Sự kiện lịch sử đã hoàn tất → Past Simple (invented).' },
      { id: 'pp_102', type: 'mc', q: 'Oh no! Someone ___ coffee on my keyboard!', opts: ['spilled', 'has spilled', 'spills', 'was spilling'], ans: 1, exp: 'Sự việc vừa xảy ra thấy ngay kết quả trước mắt → has spilled.' },
      { id: 'pp_103', type: 'mc', q: 'When I lived in Japan, I ___ sushi almost every weekend.', opts: ['have eaten', 'ate', 'eat', 'have been eating'], ans: 1, exp: '"When I lived in Japan" là giai đoạn đã kết thúc → ate.' },
      { id: 'pp_104', type: 'mc', q: 'I ___ in Italy. (Meaning: at some unspecified time in my life, not now)', opts: ['live', 'have lived', 'am living', 'had live'], ans: 1, exp: 'Không dùng for/since → "have lived" nhấn mạnh trải nghiệm từng sống ở Ý.' },
      { id: 'pp_105', type: 'mc', q: 'How many emails ___ today? (The workday is not over yet)', opts: ['did you send', 'have you sent', 'do you send', 'were you sending'], ans: 1, exp: '"today" chưa kết thúc → have you sent.' },
      { id: 'pp_106', type: 'mc', q: 'How many emails ___ yesterday?', opts: ['have you sent', 'did you send', 'do you send', 'had you sent'], ans: 1, exp: '"yesterday" đã kết thúc → did you send.' },
      { id: 'pp_107', type: 'mc', q: 'The company ___ in 1995 and ___ rapidly ever since.', opts: ['started / has grown', 'has started / grew', 'started / grew', 'has started / has grown'], ans: 0, exp: '"in 1995" → Past Simple (started); "ever since" → Present Perfect (has grown).' },
      { id: 'pp_108', type: 'mc', q: 'I ___ my leg when I was skiing in 2022.', opts: ['have broken', 'broke', 'break', 'had break'], ans: 1, exp: 'Có mốc "in 2022" → broke.' },
      { id: 'pp_109', type: 'mc', q: 'I can\'t walk properly because I ___ my ankle.', opts: ['sprained', 'have sprained', 'sprain', 'was spraining'], ans: 1, exp: 'Nguyên nhân dẫn đến kết quả hiện tại ("can\'t walk") → have sprained.' },
      { id: 'pp_110', type: 'mc', q: 'She ___ her driving test on her first attempt last month.', opts: ['has passed', 'passed', 'passes', 'has been passing'], ans: 1, exp: '"last month" → Past Simple (passed).' },
      { id: 'pp_111', type: 'fill', q: 'They (buy) ___ their house in 2019.', hint: 'Có mốc năm 2019', ans: ['bought'], exp: 'Mốc năm xác định → Quá khứ đơn (bought).' },
      { id: 'pp_112', type: 'fill', q: 'We (not / see) ___ that movie yet.', hint: 'Có yet', ans: ["haven't seen", 'have not seen'], exp: 'Hiện tại hoàn thành phủ định: haven\'t seen.' },
      { id: 'pp_113', type: 'fill', q: 'He (finish) ___ his degree two years ago.', hint: 'Có ago', ans: ['finished'], exp: '"two years ago" → Quá khứ đơn (finished).' },
      { id: 'pp_114', type: 'fill', q: 'So far this year, I (read) ___ twelve books.', hint: 'So far this year = chưa hết năm', ans: ['have read', "'ve read"], exp: 'Unfinished time → have read.' },
      { id: 'pp_115', type: 'fill', q: 'Yesterday evening, she (cook) ___ a wonderful meal.', hint: 'Yesterday evening', ans: ['cooked'], exp: 'Thời gian đã qua → cooked.' },
      { id: 'pp_116', type: 'fill', q: 'I (lose) ___ my wallet! Can you help me look for it?', hint: 'Kết quả ở hiện tại', ans: ['have lost', "'ve lost"], exp: 'Đang mất ngay lúc này → have lost.' },
      { id: 'pp_117', type: 'fill', q: 'In 2020, many companies (switch) ___ to remote work.', hint: 'In 2020', ans: ['switched'], exp: 'Mốc năm 2020 → switched.' },
      { id: 'pp_118', type: 'fill', q: 'My English (improve) ___ a lot since I started practicing daily.', hint: 'Kéo dài đến hiện tại', ans: ['has improved', "'s improved"], exp: 'Mệnh đề chính đi với since → has improved.' },
      { id: 'pp_119', type: 'fill', q: 'She (meet) ___ her husband at a conference in 2017.', hint: 'In 2017', ans: ['met'], exp: 'Mốc năm 2017 → met.' },
      { id: 'pp_120', type: 'fill', q: 'I (never / see) ___ such a beautiful sunset in my life.', hint: 'Trải nghiệm trong đời', ans: ['have never seen', "'ve never seen"], exp: 'Trải nghiệm đến hiện tại → have never seen.' },

      /* ===== 5. EVER / NEVER / YET / ALREADY (25 câu: 18 MC + 7 Fill) ===== */
      { id: 'pp_121', type: 'mc', q: 'Have you ___ eaten Korean BBQ?', opts: ['never', 'ever', 'yet', 'already'], ans: 1, exp: 'Câu hỏi trải nghiệm dùng "ever".' },
      { id: 'pp_122', type: 'mc', q: 'No, I have ___ tried rock climbing.', opts: ['ever', 'never', 'not never', 'yet'], ans: 1, exp: 'Phủ định trải nghiệm dùng "never" (không dùng chung với "not").' },
      { id: 'pp_123', type: 'mc', q: 'I\'ve ___ brushed my teeth, so I\'m ready for bed.', opts: ['yet', 'already', 'ever', 'still'], ans: 1, exp: 'Đã xong rồi → already.' },
      { id: 'pp_124', type: 'mc', q: 'Has the delivery arrived ___?', opts: ['already', 'yet', 'never', 'ever'], ans: 1, exp: 'Cuối câu hỏi mong chờ việc xảy ra → yet.' },
      { id: 'pp_125', type: 'mc', q: 'No, I haven\'t booked the flight ___.', opts: ['already', 'yet', 'never', 'ever'], ans: 1, exp: 'Cuối câu phủ định → yet.' },
      { id: 'pp_126', type: 'mc', q: 'Which sentence is WRONG?', opts: ['I\'ve already seen that film.', 'I\'ve seen that film already.', 'I haven\'t seen that film yet.', 'I haven\'t never seen that film.'], ans: 3, exp: 'Cấm dùng phủ định kép "haven\'t never".' },
      { id: 'pp_127', type: 'mc', q: 'Wow, have you finished the whole book ___? You read so fast!', opts: ['yet', 'already', 'never', 'still'], ans: 1, exp: 'Câu hỏi bày tỏ sự NGẠC NHIÊN vì xong sớm hơn dự kiến → dùng "already"!' },
      { id: 'pp_128', type: 'mc', q: 'Has your brother ___ lived abroad?', opts: ['never', 'ever', 'yet', 'already'], ans: 1, exp: 'Câu hỏi về trải nghiệm trong đời → ever.' },
      { id: 'pp_129', type: 'mc', q: 'Nothing like this has ___ happened to me before.', opts: ['never', 'ever', 'yet', 'already'], ans: 1, exp: '"Nothing" đã mang nghĩa phủ định → dùng "ever" (không dùng "never" thành phủ định kép).' },
      { id: 'pp_130', type: 'mc', q: 'Don\'t tell me the ending — I haven\'t watched the final episode ___!', opts: ['already', 'yet', 'ever', 'just'], ans: 1, exp: 'Cuối câu phủ định → yet.' },
      { id: 'pp_131', type: 'mc', q: 'You don\'t need to print the tickets; I\'ve printed them ___.', opts: ['yet', 'already', 'ever', 'never'], ans: 1, exp: '"already" có thể đứng cuối câu khẳng định.' },
      { id: 'pp_132', type: 'mc', q: 'Have you ___ met a famous actor in real life?', opts: ['never', 'ever', 'yet', 'since'], ans: 1, exp: 'Câu hỏi trải nghiệm → ever.' },
      { id: 'pp_133', type: 'mc', q: 'She has ___ been late for a single class this semester.', opts: ['ever', 'never', 'yet', 'not never'], ans: 1, exp: 'Chưa từng đi muộn → has never been.' },
      { id: 'pp_134', type: 'mc', q: 'Where does "already" normally go in "I have finished my dinner"?', opts: ['Before "I"', 'Between "have" and "finished" (or at the end)', 'Between "finished" and "my"', 'Before "have"'], ans: 1, exp: '"already" đứng giữa have/has và V3 hoặc ở cuối câu.' },
      { id: 'pp_135', type: 'mc', q: 'Is dinner ready ___? I\'m starving!', opts: ['already', 'yet', 'never', 'ever'], ans: 1, exp: 'Hỏi xem đã xong chưa → yet.' },
      { id: 'pp_136', type: 'mc', q: 'They have ___ signed the agreement, so we can start tomorrow.', opts: ['yet', 'already', 'ever', 'never'], ans: 1, exp: 'Đã ký xong rồi → already.' },
      { id: 'pp_137', type: 'mc', q: 'Hardly anyone has ___ climbed that peak in winter.', opts: ['never', 'ever', 'yet', 'already'], ans: 1, exp: '"Hardly anyone" mang nghĩa phủ định → dùng "ever" (tránh phủ định kép).' },
      { id: 'pp_138', type: 'mc', q: 'He hasn\'t decided which university to apply to ___.', opts: ['already', 'yet', 'never', 'ever'], ans: 1, exp: 'Cuối câu phủ định → yet.' },
      { id: 'pp_139', type: 'fill', q: 'Have you ___ been to Ha Long Bay? (ever / never)', hint: 'Câu hỏi trải nghiệm', ans: ['ever'], exp: 'Câu hỏi trải nghiệm → ever.' },
      { id: 'pp_140', type: 'fill', q: 'I have ___ seen snow in my entire life. (ever / never)', hint: 'Chưa bao giờ', ans: ['never'], exp: 'Chưa từng → never.' },
      { id: 'pp_141', type: 'fill', q: 'She hasn\'t finished her essay ___. (yet / already)', hint: 'Cuối câu phủ định', ans: ['yet'], exp: 'Cuối câu phủ định → yet.' },
      { id: 'pp_142', type: 'fill', q: 'Thanks, but I\'ve ___ had breakfast. (yet / already)', hint: 'Đã ăn rồi', ans: ['already'], exp: 'Đã xong rồi → already.' },
      { id: 'pp_143', type: 'fill', q: 'Have they announced the winners ___? (yet / already)', hint: 'Hỏi đã công bố chưa', ans: ['yet'], exp: 'Cuối câu hỏi "chưa?" → yet.' },
      { id: 'pp_144', type: 'fill', q: 'We\'ve paid the deposit ___. (yet / already)', hint: 'Cuối câu khẳng định', ans: ['already'], exp: 'Cuối câu khẳng định → already.' },
      { id: 'pp_145', type: 'fill', q: 'Has she ___ tried Vietnamese pho? (ever / never)', hint: 'Câu hỏi trải nghiệm', ans: ['ever'], exp: 'Câu hỏi trải nghiệm → ever.' },

      /* ===== 6. JUST / STILL / RECENTLY / SO FAR (15 câu: 10 MC + 5 Fill) ===== */
      { id: 'pp_146', type: 'mc', q: 'Careful! I\'ve ___ mopped the floor, so it\'s still wet.', opts: ['yet', 'just', 'ever', 'since'], ans: 1, exp: 'Vừa mới lau xong → just.' },
      { id: 'pp_147', type: 'mc', q: 'It\'s 11 PM and my package ___ hasn\'t arrived.', opts: ['yet', 'already', 'still', 'just'], ans: 2, exp: '"still" đứng TRƯỚC "hasn\'t/haven\'t" để nhấn mạnh sự chờ đợi sốt ruột.' },
      { id: 'pp_148', type: 'mc', q: 'We have raised $5,000 for the charity ___.', opts: ['ago', 'so far', 'yesterday', 'last month'], ans: 1, exp: '"so far" (cho đến nay) đi với Hiện tại hoàn thành.' },
      { id: 'pp_149', type: 'mc', q: 'Have you seen any good movies ___?', opts: ['ago', 'lately', 'last week', 'in 2022'], ans: 1, exp: '"lately / recently" (gần đây) đi với Hiện tại hoàn thành.' },
      { id: 'pp_150', type: 'mc', q: 'Which sentence has the CORRECT word order for "still"?', opts: ['I haven\'t still finished.', 'I still haven\'t finished.', 'I haven\'t finished still.', 'Still I haven\'t finished yet.'], ans: 1, exp: '"still" đứng ngay trước "haven\'t/hasn\'t".' },
      { id: 'pp_151', type: 'mc', q: 'She\'s ___ stepped out for a second; please have a seat.', opts: ['yet', 'just', 'still', 'ever'], ans: 1, exp: 'Vừa mới ra ngoài 1 lát → has just stepped out.' },
      { id: 'pp_152', type: 'mc', q: 'Up to now, we ___ only three chapters of the textbook.', opts: ['covered', 'have covered', 'cover', 'are covering'], ans: 1, exp: '"Up to now" (= so far) → Present Perfect.' },
      { id: 'pp_153', type: 'mc', q: 'Traffic in the city ___ much worse recently.', opts: ['became', 'has become', 'becomes', 'was becoming'], ans: 1, exp: '"recently" → Hiện tại hoàn thành (has become).' },
      { id: 'pp_154', type: 'mc', q: 'They ___ haven\'t decided on the wedding date after two years of engagement.', opts: ['yet', 'already', 'still', 'just'], ans: 2, exp: 'Đứng trước "haven\'t" → still.' },
      { id: 'pp_155', type: 'mc', q: '"Would you like a cup of tea?" — "No thanks, I\'ve ___ had one."', opts: ['yet', 'just', 'still', 'ever'], ans: 1, exp: 'Vừa mới uống xong → have just had.' },
      { id: 'pp_156', type: 'fill', q: 'He ___ hasn\'t replied to my email! (still / yet)', hint: 'Đứng trước hasn\'t', ans: ['still'], exp: 'still + hasn\'t.' },
      { id: 'pp_157', type: 'fill', q: 'The train has ___ left the station — we missed it by seconds! (just / yet)', hint: 'Vừa mới rời đi', ans: ['just'], exp: 'has just left.' },
      { id: 'pp_158', type: 'fill', q: 'So ___, everything has gone according to plan.', hint: 'Cụm "cho đến nay"', ans: ['far'], exp: 'So far = cho đến nay.' },
      { id: 'pp_159', type: 'fill', q: 'I (just / hear) ___ the great news about your promotion!', hint: 'have + just + V3 của hear', ans: ['have just heard', "'ve just heard"], exp: 'hear – heard – heard → have just heard.' },
      { id: 'pp_160', type: 'fill', q: 'She (not / sleep) ___ well lately.', hint: 'HTHT phủ định với lately', ans: ["hasn't slept", 'has not slept'], exp: 'sleep – slept – slept → hasn\'t slept.' },

      /* ===== 7. QUESTIONS: HOW LONG vs. WHEN DID (15 câu: 10 MC + 5 Fill) ===== */
      { id: 'pp_161', type: 'mc', q: '___ have you lived in this apartment?', opts: ['When', 'How long', 'What time', 'How ago'], ans: 1, exp: 'Hỏi khoảng thời gian kéo dài đến hiện tại → How long have you...' },
      { id: 'pp_162', type: 'mc', q: '___ did you move into this apartment?', opts: ['How long', 'When', 'Since when', 'For how long'], ans: 1, exp: 'Có "did" (Quá khứ đơn) hỏi mốc thời gian → When.' },
      { id: 'pp_163', type: 'mc', q: 'Which question is grammatically CORRECT?', opts: ['When have you graduated?', 'When did you graduate?', 'How long did you know him? (still friends)', 'What time have you arrived?'], ans: 1, exp: 'Hỏi mốc thời gian "When / What time" bắt buộc dùng Quá khứ đơn.' },
      { id: 'pp_164', type: 'mc', q: 'How many countries ___ so far?', opts: ['did you visit', 'have you visited', 'do you visit', 'were you visiting'], ans: 1, exp: '"so far" → Present Perfect (have you visited).' },
      { id: 'pp_165', type: 'mc', q: 'Where ___ you buy that jacket? It\'s awesome!', opts: ['have', 'did', 'has', 'were'], ans: 1, exp: 'Hỏi chi tiết một hành động đã hoàn tất (mua ở đâu) → Where did you buy.' },
      { id: 'pp_166', type: 'mc', q: 'How long ___ your parents been married?', opts: ['do', 'did', 'have', 'are'], ans: 2, exp: 'How long + have + S + been married?' },
      { id: 'pp_167', type: 'mc', q: 'What time ___ the meeting start this morning?', opts: ['has', 'did', 'have', 'is'], ans: 1, exp: 'Hỏi giờ cụ thể ("What time") → Past Simple (did).' },
      { id: 'pp_168', type: 'mc', q: 'Have you ___ any progress with your IELTS writing?', opts: ['make', 'made', 'making', 'did'], ans: 1, exp: 'Have + S + V3 (made progress).' },
      { id: 'pp_169', type: 'mc', q: 'How long ___ she worked at that design studio?', opts: ['have', 'has', 'did', 'is'], ans: 1, exp: '"she" + has worked.' },
      { id: 'pp_170', type: 'mc', q: '___ have you known your best friend?', opts: ['When', 'How long', 'What year', 'How often'], ans: 1, exp: 'Hỏi thời lượng quen biết đến hiện tại → How long.' },
      { id: 'pp_171', type: 'fill', q: '___ long have you studied English?', hint: 'Hỏi bao lâu', ans: ['How'], exp: 'How long have you...?' },
      { id: 'pp_172', type: 'fill', q: 'When ___ (you / meet) him for the first time?', hint: 'Bẫy When + QKĐ', ans: ['did you meet'], exp: 'When did you meet...?' },
      { id: 'pp_173', type: 'fill', q: 'How many times ___ (you / watch) this film?', hint: 'Câu hỏi HTHT', ans: ['have you watched'], exp: 'How many times have you watched...?' },
      { id: 'pp_174', type: 'fill', q: 'What time ___ (she / leave) the office yesterday?', hint: 'What time + yesterday', ans: ['did she leave'], exp: 'What time did she leave...?' },
      { id: 'pp_175', type: 'fill', q: '___ (your brother / ever / drive) a truck?', hint: 'Câu hỏi ngôi 3 số ít + ever + V3', ans: ['Has your brother ever driven'], exp: 'Has + your brother + ever + driven?' },

      /* ===== 8. BEEN TO vs. GONE TO vs. BEEN IN (15 câu: 11 MC + 4 Fill) ===== */
      { id: 'pp_176', type: 'mc', q: 'Tom isn\'t at home. He ___ to the supermarket.', opts: ['has been', 'has gone', 'has been in', 'was been'], ans: 1, exp: 'Tom đang không ở nhà (đã đi và chưa về) → has gone to.' },
      { id: 'pp_177', type: 'mc', q: 'I ___ to Korea twice, and I loved the street food both times.', opts: ['have gone', 'have been', 'have been in', 'went to'], ans: 1, exp: 'Đã đi và đã về (trải nghiệm 2 lần) → have been to.' },
      { id: 'pp_178', type: 'mc', q: 'My cousin ___ in Australia for four years now.', opts: ['has gone', 'has been to', 'has been', 'went'], ans: 2, exp: 'Đang sống/ở tại Úc được 4 năm → has been in (đã có "in").' },
      { id: 'pp_179', type: 'mc', q: '"Where have you ___?" — "I went out to grab some coffee."', opts: ['gone', 'been', 'being', 'went'], ans: 1, exp: 'Người kia đã quay về trước mặt mình rồi → "Where have you been?"' },
      { id: 'pp_180', type: 'mc', q: 'She ___ to Paris, so she can recommend great cafés for your trip.', opts: ['has gone', 'has been', 'has been in', 'goes'], ans: 1, exp: 'Cô ấy đã đi Paris và về rồi nên mới tư vấn được → has been to.' },
      { id: 'pp_181', type: 'mc', q: 'Don\'t knock on Alex\'s door — he ___ to the gym.', opts: ['has been', 'has gone', 'has been in', 'been'], ans: 1, exp: 'Alex hiện không có trong phòng (đang ở phòng gym) → has gone to.' },
      { id: 'pp_182', type: 'mc', q: 'How long have you ___ in Ho Chi Minh City?', opts: ['gone', 'been to', 'been', 'went'], ans: 2, exp: 'Sống/ở trong thành phố bao lâu → have you been in.' },
      { id: 'pp_183', type: 'mc', q: 'Have your parents ever ___ to Europe?', opts: ['gone', 'been', 'being', 'went'], ans: 1, exp: 'Hỏi trải nghiệm từng đến châu Âu chưa → been to.' },
      { id: 'pp_184', type: 'mc', q: 'Ms. Lan won\'t be back until Friday; she ___ to Bangkok on business.', opts: ['has been', 'has gone', 'has been in', 'goes'], ans: 1, exp: 'Thứ Sáu mới về (đang ở Bangkok) → has gone to.' },
      { id: 'pp_185', type: 'mc', q: 'They have ___ in that hotel since Monday.', opts: ['gone', 'been to', 'been', 'went'], ans: 2, exp: 'Ở tại khách sạn từ thứ Hai → have been in.' },
      { id: 'pp_186', type: 'mc', q: 'I have never ___ to the north of Vietnam.', opts: ['gone', 'been', 'being', 'went'], ans: 1, exp: 'Chưa từng đến (trải nghiệm) → have never been to.' },
      { id: 'pp_187', type: 'fill', q: 'Dad isn\'t here; he has ___ to pick up my sister. (been / gone)', hint: 'Đi chưa về', ans: ['gone'], exp: 'Chưa về → has gone.' },
      { id: 'pp_188', type: 'fill', q: 'Have you ever ___ to Nha Trang? (been / gone)', hint: 'Hỏi trải nghiệm', ans: ['been'], exp: 'Trải nghiệm đã từng đến → been.' },
      { id: 'pp_189', type: 'fill', q: 'She has ___ in Singapore for two months. (been / gone)', hint: 'Ở tại đó được 2 tháng', ans: ['been'], exp: 'have/has been in + địa điểm + khoảng thời gian.' },
      { id: 'pp_190', type: 'fill', q: 'Welcome back! Where have you ___? (been / gone)', hint: 'Đã quay về rồi', ans: ['been'], exp: 'Where have you been?' },

      /* ===== 9. FIRST TIME & SUPERLATIVE + EVER (10 câu: 7 MC + 3 Fill) ===== */
      { id: 'pp_191', type: 'mc', q: 'This is the first time I ___ Japanese ramen.', opts: ['try', 'tried', 'have tried', 'am trying'], ans: 2, exp: 'This is the first time + S + have/has + V3.' },
      { id: 'pp_192', type: 'mc', q: 'It\'s the best coffee I ___.', opts: ['ever tasted', 'have ever tasted', 'ever taste', 'am ever tasting'], ans: 1, exp: 'So sánh nhất + (that) + S + have/has + ever + V3.' },
      { id: 'pp_193', type: 'mc', q: 'This is the third time he ___ late for work this month.', opts: ['is', 'was', 'has been', 'had been'], ans: 2, exp: 'This is the third time + has been.' },
      { id: 'pp_194', type: 'mc', q: 'That was... wait: "This is the most inspiring speech I ___."', opts: ['ever heard', 'have ever heard', 'ever hear', 'am hearing'], ans: 1, exp: 'This is + so sánh nhất → have ever heard.' },
      { id: 'pp_195', type: 'mc', q: 'Is this the first time your daughter ___ on a plane?', opts: ['flies', 'flew', 'has flown', 'is flying'], ans: 2, exp: 'Is this the first time + has flown.' },
      { id: 'pp_196', type: 'mc', q: 'He is the kindest colleague I ___ with.', opts: ['ever worked', 'have ever worked', 'ever work', 'am working'], ans: 1, exp: 'So sánh nhất (the kindest) + have ever worked.' },
      { id: 'pp_197', type: 'mc', q: 'It\'s the worst storm the city ___ in fifty years.', opts: ['experienced', 'has experienced', 'experiences', 'is experiencing'], ans: 1, exp: 'It\'s the worst... → has experienced.' },
      { id: 'pp_198', type: 'fill', q: 'This is the first time I (drive) ___ on a highway.', hint: 'HTHT + V3 của drive', ans: ['have driven', "'ve driven"], exp: 'This is the first time + have driven.' },
      { id: 'pp_199', type: 'fill', q: 'That\'s the funniest movie I (ever / watch) ___.', hint: 'have + ever + V3', ans: ['have ever watched', "'ve ever watched"], exp: 'So sánh nhất + have ever watched.' },
      { id: 'pp_200', type: 'fill', q: 'This is the second time she (win) ___ the scholarship.', hint: 'HTHT + V3 của win', ans: ['has won', "'s won"], exp: 'win – won – won → has won.' }
    ]
  }
];
