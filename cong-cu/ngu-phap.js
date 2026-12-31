/* Kho Ngữ pháp & Bài tập nâng cao cho Kiến Học English */
window.KH_NP = [
  {
    id: 'pp',
    title: 'Present Perfect Tense (Hiện tại hoàn thành)',
    sub: 'Cấu trúc · For/Since · So sánh Quá khứ đơn · Ever/Never/Yet/Already · Điểm hay thiếu',
    lessons: [
      {
        t: '1. Cấu trúc, Rút gọn & Câu hỏi (Form & Questions)',
        tag: 'Cốt lõi',
        html: `<p><b>Công thức:</b> <code>S + have / has (+ not) + V3 (Past Participle)</code></p>
        <ul>
          <li><b>Khẳng định:</b> Judy <b>has traveled</b> all over the world. · They <b>have met</b> friends from other cultures.</li>
          <li><b>Phủ định:</b> Joe <b>has not (hasn't) visited</b> every country.</li>
          <li><b>Rút gọn khẳng định:</b> <code>I've / You've / We've / They've / He's / She's / It's + V3</code></li>
          <li><b>Rút gọn phủ định:</b> <code>haven't / hasn't + V3</code></li>
          <li><b>Câu hỏi Yes/No:</b> <code>Have / Has + S + V3?</code> → <i>Yes, S + have/has.</i> / <i>No, S + haven't/hasn't.</i></li>
        </ul>
        <p class="np-tip"><b>⚠️ Bổ sung hay sai:</b><br>
        • <code>He's worked</code> = <i>He <b>has</b> worked</i> (sau <code>'s</code> là V3), khác với <code>He's working</code> = <i>He <b>is</b> working</i>.<br>
        • Hỏi <b>bao lâu</b> dùng Hiện tại hoàn thành: <i><b>How long have</b> you lived here?</i><br>
        • Hỏi <b>khi nào</b> (thời điểm cụ thể) <b>bắt buộc</b> dùng Quá khứ đơn: ❌ <s>When have you bought it?</s> → ✅ <i><b>When did</b> you buy it?</i></p>`
      },
      {
        t: '2. Hai cách dùng cốt lõi: Quá trình (for/since) vs. Trải nghiệm',
        tag: 'Cốt lõi',
        html: `<ul>
          <li><b>Có mốc/khoảng thời gian (<code>for / since</code>) → Nhấn mạnh quá trình (Duration):</b> hành động bắt đầu trong quá khứ và <b>vẫn tiếp tục</b> đến hiện tại.<br>
            VD: <i>I <b>have lived</b> in Irvine <b>since 2013</b>.</i> (Từ 2013 đến giờ tôi vẫn đang sống ở Irvine.)</li>
          <li><b>Không nêu thời điểm (KHÔNG dùng <code>for / since</code>) → Nhấn mạnh trải nghiệm (Experience):</b> đã từng xảy ra lúc nào đó trước hiện tại, không quan trọng khi nào.<br>
            VD: <i>I <b>have lived</b> in Italy.</i> (Tôi từng sống ở Ý trước đây, hiện không còn ở đó nữa.)</li>
        </ul>`
      },
      {
        t: '3. Phân biệt SINCE và FOR (+ Bẫy mệnh đề sau SINCE)',
        tag: 'Hay thi',
        html: `<table class="np-tbl">
          <thead><tr><th>SINCE + Mốc bắt đầu</th><th>FOR + Khoảng thời gian</th></tr></thead>
          <tbody>
            <tr><td>Năm: <code>since 1940, since 2005</code></td><td>Số ít: <code>for a day, a week, a month, a year</code></td></tr>
            <tr><td>Mùa / Tháng / Thứ: <code>since winter, March, Monday</code></td><td>Số đếm: <code>for 2 days, 3 weeks, 10 years</code></td></tr>
            <tr><td>Mốc gần: <code>since last week / month / year</code></td><td>Từ chỉ lượng: <code>for many years, a long time, ages</code></td></tr>
            <tr><td><b>Mệnh đề quá khứ đơn:</b> <code>since + S + V2</code></td><td><i>Không dùng <code>for</code> với mệnh đề!</i></td></tr>
          </tbody>
        </table>
        <p class="np-tip"><b>⚠️ Bẫy kinh điển sau <code>since</code>:</b> Động từ trong mệnh đề sau <code>since</code> luôn chia <b>Quá khứ đơn (V2)</b>, KHÔNG chia Hiện tại hoàn thành.<br>
        ✅ <i>I have known her since we <b>met</b> in 2020.</i> · ❌ <s>since we have met</s></p>`
      },
      {
        t: '4. Hiện tại hoàn thành vs. Quá khứ đơn (Past Simple)',
        tag: 'Rất hay nhầm',
        html: `<table class="np-tbl">
          <thead><tr><th>Past Simple (V2)</th><th>Present Perfect (have/has + V3)</th></tr></thead>
          <tbody>
            <tr><td><b>1. Specified time</b> (thời điểm cụ thể): <i>in 2014, yesterday, last night, 2 days ago</i></td><td><b>1. Unspecified time</b> (không nêu rõ lúc nào): <i>many times, before, ever, never</i></td></tr>
            <tr><td><b>2. Finished time</b> (khung thời gian đã kết thúc): <i>I <b>drank</b> two lassi this morning.</i> (nói lúc chiều/tối)</td><td><b>2. Unfinished time</b> (khung thời gian chưa hết): <i>I <b>have drunk</b> two lassi this morning.</i> (vẫn đang buổi sáng)</td></tr>
          </tbody>
        </table>
        <p style="margin-top:8px">✅ <i>Judy <b>visited</b> Thailand in 2014.</i> · ❌ <s>Judy has visited Thailand in 2014.</s> · ✅ <i>Judy <b>has visited</b> Thailand many times.</i></p>`
      },
      {
        t: '5. Trạng từ: Ever · Never · Yet · Already (+ Just · Still · So far)',
        tag: 'Đầy đủ',
        html: `<table class="np-tbl">
          <thead><tr><th>Trạng từ</th><th>Vị trí &amp; Loại câu</th><th>Ý nghĩa</th></tr></thead>
          <tbody>
            <tr><td><b>ever</b></td><td>Câu hỏi: <code>Have/Has + S + ever + V3?</code></td><td>Đã từng (lần nào trong đời)</td></tr>
            <tr><td><b>never</b></td><td>Khẳng định mang nghĩa phủ định: <code>S + have/has + never + V3</code></td><td>Chưa bao giờ (<b>Cấm</b> dùng chung với <code>not</code>!)</td></tr>
            <tr><td><b>yet</b></td><td>Cuối câu hỏi &amp; câu phủ định</td><td>Chưa xong (nhưng tin sẽ làm)</td></tr>
            <tr><td><b>already</b></td><td>Giữa <code>have/has</code> &amp; <code>V3</code> HOẶC cuối câu (KĐ / hỏi ngạc nhiên)</td><td>Đã xong rồi, không cần làm nữa</td></tr>
            <tr><td><b>just</b> <i>(bổ sung)</i></td><td>Giữa <code>have/has</code> &amp; <code>V3</code></td><td>Vừa mới xảy ra (<i>I've just arrived.</i>)</td></tr>
            <tr><td><b>still</b> <i>(bổ sung)</i></td><td>Đứng <b>trước</b> <code>haven't / hasn't</code></td><td>Vẫn chưa (nhấn mạnh sốt ruột: <i>He still hasn't called.</i>)</td></tr>
            <tr><td><b>so far / recently / lately</b> <i>(bổ sung)</i></td><td>Đầu hoặc cuối câu</td><td>Cho đến nay / gần đây</td></tr>
          </tbody>
        </table>
        <p class="np-tip"><b>⚠️ Hai vị trí của <code>already</code>:</b> <i>I've <b>already</b> brushed my teeth.</i> = <i>I've brushed my teeth <b>already</b>.</i><br>
        <b>⚠️ Cấm phủ định kép:</b> ❌ <s>I haven't never ridden an elephant.</s> → ✅ <i>I have <b>never</b> ridden an elephant.</i></p>`
      },
      {
        t: '6. Bổ sung nâng cao: Been to / Gone to / Been in & Cấu trúc The first time',
        tag: 'Bổ sung IELTS',
        html: `<ul>
          <li><b><code>have/has been to</code></b> = đã đi và <b>đã về</b> (trải nghiệm): <i>She <b>has been to</b> Japan twice.</i></li>
          <li><b><code>have/has gone to</code></b> = đã đi và <b>hiện vẫn đang ở đó</b> (hoặc đang trên đường): <i>Where's Tom? — He <b>has gone to</b> the bank.</i></li>
          <li><b><code>have/has been in</code></b> = đã sống/ở tại đó được một khoảng thời gian: <i>They <b>have been in</b> London for 3 years.</i></li>
          <li><b>Cấu trúc số lần &amp; so sánh nhất (rất hay dùng trong IELTS):</b><br>
            • <code>This is the first / second time + S + have/has + V3</code><br>
            VD: <i>This is the first time I <b>have driven</b> a manual car.</i> (❌ <s>I drive</s>)<br>
            • <code>It's the best / worst / most ... (that) + S + have/has + ever + V3</code><br>
            VD: <i>It's the hardest exam I <b>have ever taken</b>.</i></li>
        </ul>`
      }
    ],
    exercises: [
      /* ========== DẠNG 1: TRẮC NGHIỆM BẪY (12 CÂU KHÓ) ========== */
      {
        id: 'pp_mc1', type: 'mc',
        q: 'It is 8:00 PM now. "I ___ three cups of coffee this morning, so I felt jittery all afternoon."',
        opts: ['have drunk', 'drank', 'have been drinking', 'had drunk'],
        ans: 1,
        exp: 'Bây giờ đã là 8 giờ tối → "this morning" là khoảng thời gian ĐÃ KẾT THÚC (finished time) → bắt buộc dùng Quá khứ đơn (drank).'
      },
      {
        id: 'pp_mc2', type: 'mc',
        q: 'It is 10:30 AM. "I ___ three cups of coffee this morning and I still feel sleepy."',
        opts: ['drank', 'drink', 'have drunk', 'was drinking'],
        ans: 2,
        exp: 'Lúc nói là 10:30 sáng → "this morning" CHƯA KẾT THÚC (unfinished time) → dùng Hiện tại hoàn thành (have drunk).'
      },
      {
        id: 'pp_mc3', type: 'mc',
        q: 'My manager isn\'t in the office right now. She ___ to Singapore for a conference.',
        opts: ['has been', 'has gone', 'went to', 'has been in'],
        ans: 1,
        exp: 'Cô ấy không có ở văn phòng lúc này (đã đi và hiện vẫn ở Singapore) → dùng "has gone to". ("has been to" nghĩa là đã đi và về rồi).'
      },
      {
        id: 'pp_mc4', type: 'mc',
        q: 'We have stayed in touch with our professor ever since we ___ from university in 2021.',
        opts: ['have graduated', 'graduate', 'graduated', 'were graduating'],
        ans: 2,
        exp: 'Bẫy sau "since": mệnh đề chỉ mốc thời gian sau "since" luôn chia Quá khứ đơn (graduated), mệnh đề chính mới chia Hiện tại hoàn thành.'
      },
      {
        id: 'pp_mc5', type: 'mc',
        q: 'Which sentence is grammatically CORRECT?',
        opts: [
          'Judy has visited Thailand in 2014.',
          'When have you finished the Coursera course?',
          'I haven\'t never ridden an elephant before.',
          'She still hasn\'t replied to my email.'
        ],
        ans: 3,
        exp: 'A sai vì có mốc xác định "in 2014"; B sai vì "When" hỏi thời điểm cụ thể phải dùng "When did you..."; C sai lỗi phủ định kép "haven\'t never"; D đúng chuẩn vị trí "still" đứng trước "hasn\'t".'
      },
      {
        id: 'pp_mc6', type: 'mc',
        q: 'This is the third time he ___ his password this week.',
        opts: ['forgets', 'forgot', 'has forgotten', 'had forgotten'],
        ans: 2,
        exp: 'Cấu trúc "This is the first/second/third time + S + have/has + V3" bắt buộc chia Hiện tại hoàn thành (has forgotten).'
      },
      {
        id: 'pp_mc7', type: 'mc',
        q: 'How long ___ your best friend?',
        opts: ['do you know', 'did you know', 'have you known', 'have you been knowing'],
        ans: 2,
        exp: '"know" là động từ trạng thái (stative verb) không dùng dạng tiếp diễn, hỏi quá trình kéo dài đến hiện tại dùng "How long have you known".'
      },
      {
        id: 'pp_mc8', type: 'mc',
        q: 'No need to buy groceries — I\'ve ___ been to the supermarket.',
        opts: ['yet', 'already', 'ever', 'still'],
        ans: 1,
        exp: '"already" dùng trong câu khẳng định diễn tả việc đã làm xong rồi và không cần làm lại nữa.'
      },
      {
        id: 'pp_mc9', type: 'mc',
        q: 'They have lived in this neighborhood ___ almost a decade, ___ last autumn they have been thinking of moving.',
        opts: ['since / for', 'for / since', 'for / from', 'since / in'],
        ans: 1,
        exp: '"almost a decade" là khoảng thời gian → dùng FOR; "last autumn" là mốc thời gian (last + mùa/năm/tuần) → dùng SINCE.'
      },
      {
        id: 'pp_mc10', type: 'mc',
        q: '"Have you seen my glasses?" — "Yes, I ___ them on the kitchen table five minutes ago."',
        opts: ['have seen', 'saw', 'have just seen', 'see'],
        ans: 1,
        exp: 'Có mốc thời gian quá khứ xác định "five minutes ago" → bắt buộc dùng Quá khứ đơn (saw), dù chỉ mới 5 phút trước!'
      },
      {
        id: 'pp_mc11', type: 'mc',
        q: 'That\'s by far the most challenging grammar test I ___.',
        opts: ['ever took', 'have ever taken', 'am ever taking', 'had ever took'],
        ans: 1,
        exp: 'Sau so sánh nhất nói về trải nghiệm đến hiện tại dùng Present Perfect + ever + V3 ("have ever taken").'
      },
      {
        id: 'pp_mc12', type: 'mc',
        q: 'I have ___ in Tokyo for six months, so I know the subway system quite well now.',
        opts: ['gone', 'been to', 'been', 'went'],
        ans: 2,
        exp: 'Ở/sống tại một nơi trong một khoảng thời gian (for six months) dùng "have been in" → chọn "been" (đã có "in" phía sau).'
      },

      /* ========== DẠNG 2: CHIA ĐỘNG TỪ & ĐIỀN TỪ NÂNG CAO (10 CÂU) ========== */
      {
        id: 'pp_fi1', type: 'fill',
        q: 'She (not / write) ___ the final report yet, even though the deadline is tonight.',
        hint: 'Phủ định Hiện tại hoàn thành + V3 của write',
        ans: ["hasn't written", 'has not written'],
        exp: 'Có "yet" ở cuối câu phủ định → chia Hiện tại hoàn thành phủ định: hasn\'t written (V3 của write là written).'
      },
      {
        id: 'pp_fi2', type: 'fill',
        q: 'My parents (be) ___ married since 1998.',
        hint: 'Chủ ngữ số nhiều + V3 của be',
        ans: ['have been', "'ve been"],
        exp: 'Có "since 1998" (mốc quá khứ kéo dài đến hiện tại) → have been.'
      },
      {
        id: 'pp_fi3', type: 'fill',
        q: '___ (you / ever / ride) a motorbike in heavy rain?',
        hint: 'Câu hỏi trải nghiệm với ever + V3 của ride',
        ans: ['Have you ever ridden'],
        exp: 'Câu hỏi trải nghiệm: Have + S + ever + V3. V3 của ride là ridden.'
      },
      {
        id: 'pp_fi4', type: 'fill',
        q: 'When ___ (he / buy) that laptop? It looks brand new.',
        hint: 'Cẩn thận bẫy từ để hỏi When!',
        ans: ['did he buy'],
        exp: 'Câu hỏi với "When" hỏi thời điểm cụ thể trong quá khứ → bắt buộc dùng Quá khứ đơn: did he buy.'
      },
      {
        id: 'pp_fi5', type: 'fill',
        q: 'We (know) ___ each other since we (be) ___ kids. (Viết 2 đáp án cách nhau bằng dấu phẩy)',
        hint: 'Mệnh đề chính HTHT, mệnh đề sau since là QKĐ',
        ans: ['have known, were', "'ve known, were"],
        exp: 'Mệnh đề chính dùng Hiện tại hoàn thành (have known), mệnh đề sau "since" dùng Quá khứ đơn (were).'
      },
      {
        id: 'pp_fi6', type: 'fill',
        q: 'I\'m not hungry. I (just / eat) ___ a huge bowl of pho.',
        hint: 'just đứng giữa have và V3 của eat',
        ans: ['have just eaten', "'ve just eaten"],
        exp: 'Hành động vừa mới xảy ra có kết quả ở hiện tại (không đói): have just eaten (V3 của eat là eaten).'
      },
      {
        id: 'pp_fi7', type: 'fill',
        q: 'He (break) ___ his leg last winter, so he couldn\'t join the marathon.',
        hint: 'Chú ý mốc "last winter"',
        ans: ['broke'],
        exp: '"last winter" là thời gian quá khứ xác định và đã kết thúc → chia Quá khứ đơn: broke.'
      },
      {
        id: 'pp_fi8', type: 'fill',
        q: 'So far this month, our team (choose) ___ three new projects to launch.',
        hint: '"So far this month" = cho đến nay trong tháng này (chưa hết tháng)',
        ans: ['has chosen', 'have chosen'],
        exp: '"So far this month" là thời gian chưa kết thúc → Hiện tại hoàn thành. V3 của choose là chosen.'
      },
      {
        id: 'pp_fi9', type: 'fill',
        q: 'Điền SINCE hoặc FOR: "He has worked as a software engineer ___ more than seven years, ___ he graduated in 2019." (cách nhau bằng dấu phẩy)',
        hint: 'khoảng thời gian vs. mệnh đề quá khứ',
        ans: ['for, since'],
        exp: '"more than seven years" là khoảng thời gian → for; "he graduated in 2019" là mệnh đề mốc bắt đầu → since.'
      },
      {
        id: 'pp_fi10', type: 'fill',
        q: 'Tom (never / speak) ___ in front of such a large audience before.',
        hint: 'Không dùng not chung với never + V3 của speak',
        ans: ['has never spoken', "'s never spoken"],
        exp: 'Trải nghiệm chưa từng có: has never spoken (V3 của speak là spoken; không thêm not).'
      },

      /* ========== DẠNG 3: TÌM & SỬA LỖI SAI (8 CÂU KINH ĐIỂN) ========== */
      {
        id: 'pp_er1', type: 'err',
        q: 'Judy has visited Thailand in 2014.',
        hint: 'Viết lại cả câu cho đúng ngữ pháp',
        ans: ['Judy visited Thailand in 2014.'],
        exp: 'Có thời điểm xác định trong quá khứ ("in 2014") → không được dùng Hiện tại hoàn thành, phải đổi "has visited" thành "visited".'
      },
      {
        id: 'pp_er2', type: 'err',
        q: 'I haven\'t never eaten raw fish.',
        hint: 'Lỗi phủ định kép với never',
        ans: ['I have never eaten raw fish.', "I've never eaten raw fish."],
        exp: 'Không dùng "not" và "never" trong cùng một câu → bỏ "not": I have never eaten raw fish.'
      },
      {
        id: 'pp_er3', type: 'err',
        q: 'I have lived in Ho Chi Minh City since five years.',
        hint: 'Kiểm tra từ nối thời gian',
        ans: ['I have lived in Ho Chi Minh City for five years.', "I've lived in Ho Chi Minh City for five years.", 'I have lived in Ho Chi Minh City for 5 years.', "I've lived in Ho Chi Minh City for 5 years."],
        exp: '"five years" là khoảng thời gian (duration) → phải dùng FOR, không dùng SINCE.'
      },
      {
        id: 'pp_er4', type: 'err',
        q: 'She has been much happier since she has changed her job.',
        hint: 'Kiểm tra động từ trong mệnh đề sau since',
        ans: ['She has been much happier since she changed her job.', "She's been much happier since she changed her job."],
        exp: 'Sau "since" phải chia Quá khứ đơn ("changed"), không chia Hiện tại hoàn thành ("has changed").'
      },
      {
        id: 'pp_er5', type: 'err',
        q: 'When have you started learning English?',
        hint: 'Kiểm tra thì đi với câu hỏi When',
        ans: ['When did you start learning English?'],
        exp: 'Câu hỏi "When" hỏi mốc thời gian cụ thể → dùng Quá khứ đơn: When did you start learning English?'
      },
      {
        id: 'pp_er6', type: 'err',
        q: 'He has gone to Da Nang three times this year.',
        hint: 'Phân biệt gone to và been to',
        ans: ['He has been to Da Nang three times this year.', "He's been to Da Nang three times this year."],
        exp: 'Nói về trải nghiệm đã đi và về (ba lần) phải dùng "has been to", không dùng "has gone to".'
      },
      {
        id: 'pp_er7', type: 'err',
        q: 'They didn\'t send the contract yet.',
        hint: 'Chú ý trạng từ yet (chuẩn ngữ pháp học thuật / IELTS)',
        ans: ["They haven't sent the contract yet.", 'They have not sent the contract yet.'],
        exp: 'Trong ngữ pháp chuẩn học thuật/IELTS, "yet" (chưa xong nhưng sẽ làm) đi với Hiện tại hoàn thành phủ định: haven\'t sent.'
      },
      {
        id: 'pp_er8', type: 'err',
        q: 'This is the first time I see snow in real life.',
        hint: 'Cấu trúc This is the first time + ...',
        ans: ['This is the first time I have seen snow in real life.', "This is the first time I've seen snow in real life."],
        exp: 'Sau "This is the first time" phải dùng Hiện tại hoàn thành: I have seen.'
      },

      /* ========== DẠNG 4: DỊCH VIỆT → ANH (10 CÂU TỪ TRUNG CẤP ĐẾN KHÓ) ========== */
      {
        id: 'pp_tr1', type: 'trans',
        q: 'Bạn đã bao giờ cưỡi voi chưa?',
        hint: 'Dùng: ever / ride / an elephant',
        ans: ['Have you ever ridden an elephant?'],
        exp: 'Câu hỏi trải nghiệm: Have you ever + V3 (ridden) + an elephant?'
      },
      {
        id: 'pp_tr2', type: 'trans',
        q: 'Tôi đã đánh răng rồi.',
        hint: 'Dùng: already / brush my teeth (chấp nhận cả 2 vị trí của already)',
        ans: ["I've already brushed my teeth.", 'I have already brushed my teeth.', "I've brushed my teeth already.", 'I have brushed my teeth already.'],
        exp: '"already" có thể đứng giữa have và V3 hoặc đứng cuối câu.'
      },
      {
        id: 'pp_tr3', type: 'trans',
        q: 'Anh ấy vẫn chưa trả lời tin nhắn của tôi.',
        hint: 'Dùng: reply to my message + yet (hoặc still)',
        ans: ["He hasn't replied to my message yet.", 'He has not replied to my message yet.', "He still hasn't replied to my message.", 'He still has not replied to my message.'],
        exp: 'Có thể dùng "yet" ở cuối câu phủ định hoặc "still" đứng trước "hasn\'t".'
      },
      {
        id: 'pp_tr4', type: 'trans',
        q: 'Tôi đã sống ở Hà Nội từ năm 2018.',
        hint: 'Dùng: live / Hanoi / since',
        ans: ['I have lived in Hanoi since 2018.', "I've lived in Hanoi since 2018."],
        exp: 'Quá trình kéo dài từ mốc 2018 đến hiện tại → have lived ... since 2018.'
      },
      {
        id: 'pp_tr5', type: 'trans',
        q: 'Chúng tôi quen biết nhau kể từ khi chúng tôi học đại học.',
        hint: 'Dùng: know each other / since / we were in college (hoặc at university)',
        ans: [
          'We have known each other since we were in college.',
          "We've known each other since we were in college.",
          'We have known each other since we were at university.',
          "We've known each other since we were at university.",
          'We have known each other since we were in university.',
          "We've known each other since we were in university."
        ],
        exp: 'Mệnh đề chính dùng Present Perfect (have known), mệnh đề sau "since" dùng Past Simple (were).'
      },
      {
        id: 'pp_tr6', type: 'trans',
        q: 'Đây là lần đầu tiên tôi ăn món ăn Ấn Độ.',
        hint: 'Dùng: This is the first time / eat / Indian food',
        ans: [
          'This is the first time I have eaten Indian food.',
          "This is the first time I've eaten Indian food.",
          'This is the first time I have tried Indian food.',
          "This is the first time I've tried Indian food."
        ],
        exp: 'Cấu trúc: This is the first time + S + have/has + V3 (eaten).'
      },
      {
        id: 'pp_tr7', type: 'trans',
        q: 'Cô ấy đã đi Nhật rồi, tuần sau cô ấy mới về.',
        hint: 'Dùng: has gone to Japan / she will come back (hoặc return) next week',
        ans: [
          'She has gone to Japan, and she will come back next week.',
          "She's gone to Japan, and she will come back next week.",
          'She has gone to Japan; she will come back next week.',
          'She has gone to Japan, and she will return next week.',
          "She's gone to Japan, and she'll be back next week.",
          'She has gone to Japan and will come back next week.'
        ],
        exp: 'Vì tuần sau mới về (hiện vẫn ở Nhật) → bắt buộc dùng "has gone to", không dùng "has been to".'
      },
      {
        id: 'pp_tr8', type: 'trans',
        q: 'Sáng nay tôi đã uống hai cốc cà phê rồi. (Hiện vẫn đang là buổi sáng)',
        hint: 'Dùng: drink / two cups of coffee / this morning',
        ans: [
          'I have drunk two cups of coffee this morning.',
          "I've drunk two cups of coffee this morning.",
          'I have already drunk two cups of coffee this morning.',
          "I've already drunk two cups of coffee this morning."
        ],
        exp: 'Thời gian chưa kết thúc (unfinished time: vẫn đang buổi sáng) → dùng Hiện tại hoàn thành (have drunk).'
      },
      {
        id: 'pp_tr9', type: 'trans',
        q: 'Tôi chưa từng đến Thái Lan, nhưng em gái tôi đã đến đó năm 2022.',
        hint: 'Vế 1: never been to Thailand · Vế 2: went there in 2022 (có mốc năm!)',
        ans: [
          'I have never been to Thailand, but my sister went there in 2022.',
          "I've never been to Thailand, but my sister went there in 2022.",
          'I have never been to Thailand, but my younger sister went there in 2022.',
          "I've never been to Thailand, but my younger sister went there in 2022."
        ],
        exp: 'Vế 1 là trải nghiệm chưa từng có → have never been to; Vế 2 có mốc năm cụ thể "in 2022" → Quá khứ đơn (went).'
      },
      {
        id: 'pp_tr10', type: 'trans',
        q: 'Đó là bộ phim hay nhất tôi từng xem.',
        hint: 'Dùng: That is (That\'s) / the best movie / ever / watch (hoặc see)',
        ans: [
          "That's the best movie I have ever watched.",
          'That is the best movie I have ever watched.',
          "That's the best movie I've ever watched.",
          'That is the best movie I have ever seen.',
          "That's the best movie I have ever seen.",
          "That's the best movie I've ever seen.",
          "It's the best movie I have ever seen.",
          "It's the best movie I've ever watched."
        ],
        exp: 'So sánh nhất + (that) + S + have/has + ever + V3.'
      },

      /* ========== DẠNG 5: LUYỆN VIẾT ĐOẠN VĂN / ĐẶT CÂU (5 ĐỀ KHÓ) ========== */
      {
        id: 'pp_wr1', type: 'write',
        q: 'Đề 1 — Cập nhật công việc / học tập hôm nay (4–6 câu)',
        prompt: 'Viết 4–6 câu kể những việc bạn đã làm xong hôm nay, việc vừa mới làm, và việc vẫn chưa xong. Bắt buộc dùng ít nhất 3 từ trong nhóm: already, yet, just, still.',
        checks: [
          { label: 'Ít nhất 35 từ', fn: 'words>=35' },
          { label: 'Có cấu trúc have/has + V3', fn: 'hasPP' },
          { label: 'Có dùng already / yet / just / still', fn: 're:\\b(already|yet|just|still)\\b' },
          { label: 'Không dính lỗi phủ định kép (not + never)', fn: 'noDoubleNeg' }
        ],
        sample: "Today has been quite productive so far. I have already finished watching my English lesson and reviewed thirty irregular verbs. I've just taken a short break to make some tea. However, I haven't completed my speaking practice yet, and I still haven't written my summary notes. I plan to finish both before dinner."
      },
      {
        id: 'pp_wr2', type: 'write',
        q: 'Đề 2 — Trải nghiệm du lịch: Phối hợp Present Perfect & Past Simple (5–7 câu)',
        prompt: 'Viết 1 đoạn ngắn về những nơi bạn đã từng đi (Present Perfect + been to / never) và kể chi tiết 1 chuyến đi đáng nhớ nhất với mốc thời gian cụ thể (Past Simple).',
        checks: [
          { label: 'Ít nhất 45 từ', fn: 'words>=45' },
          { label: 'Có dùng been to / never / ever', fn: 're:\\b(been to|never|ever)\\b' },
          { label: 'Có mốc quá khứ cụ thể (in 20xx / last / ago)', fn: 're:\\b(in 20\\d\\d|in 19\\d\\d|last |ago|yesterday)\\b' },
          { label: 'Không ghép have/has + V3 với in 20xx', fn: 'noPPWithYear' }
        ],
        sample: "I have been to several coastal cities in Vietnam, such as Da Nang and Nha Trang, though I have never been abroad yet. The most memorable trip I have ever taken was to Phu Quoc in 2023. I went there with my family for four days. We swam in clear water every morning and tried fresh seafood at the night market. Since that trip, I have always wanted to go back."
      },
      {
        id: 'pp_wr3', type: 'write',
        q: 'Đề 3 — Hành trình học tiếng Anh của bạn (for / since + V2)',
        prompt: 'Viết 4–6 câu về quá trình học tiếng Anh của bạn. Bắt buộc dùng cả FOR (khoảng thời gian) và SINCE + mệnh đề Quá khứ đơn (VD: since I started...).',
        checks: [
          { label: 'Ít nhất 40 từ', fn: 'words>=40' },
          { label: 'Có dùng FOR', fn: 're:\\bfor\\b' },
          { label: 'Có dùng SINCE', fn: 're:\\bsince\\b' },
          { label: 'Có cấu trúc have/has + V3', fn: 'hasPP' }
        ],
        sample: "I have studied English on and off for several years, but I have become much more disciplined since I created a daily study schedule. So far, I have learned dozens of irregular verbs and practiced speaking every single day. Although I haven't reached my target IELTS score yet, my listening comprehension has improved noticeably since I started watching videos without subtitles."
      },
      {
        id: 'pp_wr4', type: 'write',
        q: 'Đề 4 — Viết 4 câu phân biệt cặp bẫy kinh điển',
        prompt: 'Tự đặt 4 câu riêng biệt thể hiện rõ sự khác nhau giữa: (1) have been to, (2) have gone to, (3) have been in, và (4) This is the first time + Present Perfect.',
        checks: [
          { label: 'Có "been to"', fn: 're:\\bbeen to\\b' },
          { label: 'Có "gone to"', fn: 're:\\bgone to\\b' },
          { label: 'Có "been in"', fn: 're:\\bbeen in\\b' },
          { label: 'Có "first time"', fn: 're:\\bfirst time\\b' }
        ],
        sample: "1. My brother has been to Korea twice for business trips.\n2. Mom isn't home right now; she has gone to the market to buy fruit.\n3. They have been in Melbourne for five years and love the weather there.\n4. This is the first time I have cooked Thai curry from scratch."
      },
      {
        id: 'pp_wr5', type: 'write',
        q: 'Đề 5 — IELTS Speaking Part 2 mini: Món ăn / Cuốn sách tuyệt nhất bạn từng thử',
        prompt: 'Viết 5–7 câu miêu tả cuốn sách, bộ phim hoặc món ăn ấn tượng nhất bạn từng trải nghiệm. Dùng cấu trúc so sánh nhất + ever + V3 và nêu lý do.',
        checks: [
          { label: 'Ít nhất 45 từ', fn: 'words>=45' },
          { label: 'Có dùng "ever"', fn: 're:\\bever\\b' },
          { label: 'Có cấu trúc have/has + V3', fn: 'hasPP' },
          { label: 'Không dính lỗi phủ định kép', fn: 'noDoubleNeg' }
        ],
        sample: "Atomic Habits is hands down the most practical book I have ever read. I bought it two years ago when I struggled to stay consistent with my study routine. Since then, I have applied its two-minute rule to almost every goal in my life. It has taught me that small daily improvements matter far more than occasional bursts of motivation, and I have recommended it to nearly all of my close friends."
      }
    ]
  }
];
