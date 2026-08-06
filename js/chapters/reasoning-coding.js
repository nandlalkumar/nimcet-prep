/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Coding–Decoding
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'coding',
        durationMin: 90,
        blurb: 'Letter shifts, reversals, positional numbering, substitution, conditional coding and coded inequalities across 100 questions.',
        questions: [

            /* ---------- Letter coding: forward shift (13) ---------- */

            Q('Coding–Decoding', 'If SUN is coded as TVO, then MOON is coded as:',
                ['NPPO', 'NPPN', 'NOOP', 'NPON'], 0,
                'Each letter advances by one position: S+1=T, U+1=V, N+1=O. So M+1=N, O+1=P, O+1=P, N+1=O, giving NPPO.'),

            Q('Coding–Decoding', 'In a certain code language, CAT is written as ECV. How is DOG written in that code?',
                ['FQI', 'FQH', 'EQI', 'FPI'], 0,
                'Each letter moves two steps forward: C+2=E, A+2=C, T+2=V. So D+2=F, O+2=Q, G+2=I, giving FQI.'),

            Q('Coding–Decoding', 'In a certain code, BOOK is written as ERRN. How is LAMP written in that code?',
                ['ODPS', 'ODSP', 'OCPS', 'NDPS'], 0,
                'Each letter moves three steps forward: B+3=E, O+3=R, O+3=R, K+3=N. So L+3=O, A+3=D, M+3=P, P+3=S, giving ODPS.'),

            Q('Coding–Decoding', 'In a certain code language, ZEBRA is written as AFCSB. How is CRAZY written in that code?',
                ['DSBAZ', 'DSBZA', 'DSBAY', 'CSBAZ'], 0,
                'Each letter moves one step forward with wrap-around: Z+1=A, E+1=F, B+1=C, R+1=S, A+1=B. So C+1=D, R+1=S, A+1=B, Z+1=A (26 wraps to 1), Y+1=Z, giving DSBAZ.'),

            Q('Coding–Decoding', 'If RED is coded as VIH, then BLUE is coded as:',
                ['FPYI', 'FPYH', 'EPYI', 'FQYI'], 0,
                'Each letter moves four steps forward: R(18)+4=V(22), E(5)+4=I(9), D(4)+4=H(8). So B(2)+4=F(6), L(12)+4=P(16), U(21)+4=Y(25), E(5)+4=I(9), giving FPYI.'),

            Q('Coding–Decoding', 'In a certain code, MANGO is written as RFSLT. How is APPLE written in that code?',
                ['FUUQJ', 'FUUQI', 'FTTQJ', 'EUUQJ'], 0,
                'Each letter moves five steps forward: M(13)+5=R(18), A(1)+5=F(6), N(14)+5=S(19), G(7)+5=L(12), O(15)+5=T(20). So A=F, P(16)+5=U(21), P=U, L(12)+5=Q(17), E(5)+5=J(10), giving FUUQJ.'),

            Q('Coding–Decoding', 'In a certain code, WORD is written as XQUH. How is CODE written in that code?',
                ['DQGI', 'DQGH', 'DPGI', 'CQGI'], 0,
                'The shifts increase: +1, +2, +3, +4 (W+1=X, O+2=Q, R+3=U, D+4=H). So C+1=D, O+2=Q, D+3=G, E+4=I, giving DQGI.'),

            Q('Coding–Decoding', 'In a certain code language, PAPER is written as RCRGT. How is PENCIL written in that code?',
                ['RGPEKN', 'RGPEKM', 'QGPEKN', 'RGPFKN'], 0,
                'Every letter moves two steps forward: P+2=R, A+2=C, P+2=R, E+2=G, R+2=T. So P+2=R, E+2=G, N+2=P, C+2=E, I+2=K, L+2=N, giving RGPEKN.'),

            Q('Coding–Decoding', 'In a certain code, XYZ is written as ABC. How is WAY written in that code?',
                ['ZDB', 'ZDA', 'ZCB', 'YDB'], 0,
                'Each letter moves three steps forward with wrap-around: X(24)+3=A, Y(25)+3=B, Z(26)+3=C. So W(23)+3=Z(26), A(1)+3=D(4), Y(25)+3=B(28-26=2), giving ZDB.'),

            Q('Coding–Decoding', 'In a certain code, LOGIC is written as RUMOI. How is BRAIN written in that code?',
                ['HXGOT', 'HXGOS', 'GXGOT', 'HWGOT'], 0,
                'Each letter moves six steps forward: L(12)+6=R(18), O(15)+6=U(21), G(7)+6=M(13), I(9)+6=O(15), C(3)+6=I(9). So B(2)+6=H(8), R(18)+6=X(24), A(1)+6=G(7), I=O, N(14)+6=T(20), giving HXGOT.'),

            Q('Coding–Decoding', 'If MAN is coded as THU, then BOY is coded as:',
                ['IVF', 'IVE', 'IUF', 'HVF'], 0,
                'Each letter moves seven steps forward: M(13)+7=T(20), A(1)+7=H(8), N(14)+7=U(21). So B(2)+7=I(9), O(15)+7=V(22), Y(25)+7=32-26=6=F, giving IVF.'),

            Q('Coding–Decoding', 'In a certain code, WAX is written as AEB. How is YARD written in that code?',
                ['CEVH', 'CEVG', 'BEVH', 'CDVH'], 0,
                'Each letter moves four steps forward with wrap-around: W(23)+4=A(27-26=1), A(1)+4=E(5), X(24)+4=B(28-26=2). So Y(25)+4=C(3), A+4=E, R(18)+4=V(22), D(4)+4=H(8), giving CEVH.'),

            Q('Coding–Decoding', 'In a certain code language, TABLE is written as WDEOH. How is CHAIR written in that code?',
                ['FKDLU', 'FKDLT', 'EKDLU', 'FJDLU'], 0,
                'Each letter moves three steps forward: T+3=W, A+3=D, B+3=E, L+3=O, E+3=H. So C+3=F, H+3=K, A+3=D, I+3=L, R+3=U, giving FKDLU.'),

            /* ---------- Letter coding: backward shift (9) ---------- */

            Q('Coding–Decoding', 'In a certain code, HOME is written as GNLD. How is DOOR written in that code?',
                ['CNNQ', 'CNNP', 'CMNQ', 'DNNQ'], 0,
                'Each letter moves one step backward: H-1=G, O-1=N, M-1=L, E-1=D. So D-1=C, O-1=N, O-1=N, R-1=Q, giving CNNQ.'),

            Q('Coding–Decoding', 'In a certain code, TRAIN is written as RPYGL. How is BUS written in that code?',
                ['ZSQ', 'ZSP', 'YSQ', 'ZRQ'], 0,
                'Each letter moves two steps backward with wrap-around: T(20)-2=R(18), R(18)-2=P(16), A(1)-2=Y(25), I(9)-2=G(7), N(14)-2=L(12). So B(2)-2=Z(26), U(21)-2=S(19), S(19)-2=Q(17), giving ZSQ.'),

            Q('Coding–Decoding', 'In a certain code language, SILVER is written as PFISBO. How is GOLDEN written in that code?',
                ['DLIABK', 'DLIABJ', 'CLIABK', 'DKIABK'], 0,
                'Each letter moves three steps backward: S(19)-3=P(16), I(9)-3=F(6), L(12)-3=I(9), V(22)-3=S(19), E(5)-3=B(2), R(18)-3=O(15). So G(7)-3=D(4), O=L, L=I, D(4)-3=A(1), E=B, N(14)-3=K(11), giving DLIABK.'),

            Q('Coding–Decoding', 'In a certain code, ZOO is written as YNN. How is APE written in that code?',
                ['ZOD', 'ZOC', 'YOD', 'ZND'], 0,
                'Each letter moves one step backward with wrap-around: Z-1=Y, O-1=N, O-1=N. So A(1)-1=Z(26), P(16)-1=O(15), E(5)-1=D(4), giving ZOD.'),

            Q('Coding–Decoding', 'In a certain code, MOUSE is written as IKQOA. How is TIGER written in that code?',
                ['PECAN', 'PECAM', 'OECAN', 'PEDAN'], 0,
                'Each letter moves four steps backward: M(13)-4=I(9), O(15)-4=K(11), U(21)-4=Q(17), S(19)-4=O(15), E(5)-4=A(1). So T(20)-4=P(16), I(9)-4=E(5), G(7)-4=C(3), E(5)-4=A(1), R(18)-4=N(14), giving PECAN.'),

            Q('Coding–Decoding', 'In a certain code, WATER is written as RVOZM. How is FIRE written in that code?',
                ['ADMZ', 'ADMY', 'ACMZ', 'ZDMZ'], 0,
                'Each letter moves five steps backward with wrap-around: W(23)-5=R(18), A(1)-5=V(22), T(20)-5=O(15), E(5)-5=Z(26), R(18)-5=M(13). So F(6)-5=A(1), I(9)-5=D(4), R(18)-5=M(13), E(5)-5=Z(26), giving ADMZ.'),

            Q('Coding–Decoding', 'In a certain code, CLOUD is written as AJMSB. How is STORM written in that code?',
                ['QRMPK', 'QRMPL', 'PRMPK', 'QRNPK'], 0,
                'Each letter moves two steps backward: C(3)-2=A(1), L(12)-2=J(10), O(15)-2=M(13), U(21)-2=S(19), D(4)-2=B(2). So S(19)-2=Q(17), T(20)-2=R(18), O=M, R(18)-2=P(16), M(13)-2=K(11), giving QRMPK.'),

            Q('Coding–Decoding', 'In a certain code language, PLANT is written as MIXKQ. How is FRUIT written in that code?',
                ['CORFQ', 'CORFP', 'BORFQ', 'CONFQ'], 0,
                'Each letter moves three steps backward: P(16)-3=M(13), L(12)-3=I(9), A(1)-3=X(24), N(14)-3=K(11), T(20)-3=Q(17). So F(6)-3=C(3), R(18)-3=O(15), U(21)-3=R(18), I(9)-3=F(6), T(20)-3=Q(17), giving CORFQ.'),

            Q('Coding–Decoding', 'In a certain code, NIGHT is written as HCABN. How is MONTH written in that code?',
                ['GIHNB', 'GIHNA', 'FIHNB', 'GJHNB'], 0,
                'Each letter moves six steps backward: N(14)-6=H(8), I(9)-6=C(3), G(7)-6=A(1), H(8)-6=B(2), T(20)-6=N(14). So M(13)-6=G(7), O(15)-6=I(9), N(14)-6=H(8), T(20)-6=N(14), H(8)-6=B(2), giving GIHNB.'),

            /* ---------- Letter coding: reversal of the word (5) ---------- */

            Q('Coding–Decoding', 'In a certain code, MONKEY is written as YEKNOM. How is DONKEY written in that code?',
                ['YEKNOD', 'YENKOD', 'YEKNDO', 'DEKNOY'], 0,
                'The word is simply written in reverse order. DONKEY reversed letter by letter is Y-E-K-N-O-D, giving YEKNOD.'),

            Q('Coding–Decoding', 'In a certain code, CAT is written as UBD. How is DOG written in that code?',
                ['HPE', 'HPD', 'GPE', 'HOE'], 0,
                'The word is first reversed and then each letter moves one step forward: CAT reversed is TAC, and T+1=U, A+1=B, C+1=D. So DOG reversed is GOD, and G+1=H, O+1=P, D+1=E, giving HPE.'),

            Q('Coding–Decoding', 'In a certain code language, INDIA is written as AIDNI. How is NEPAL written in that code?',
                ['LAPEN', 'LAPNE', 'LEPAN', 'NAPEL'], 0,
                'The letters of the word are written in reverse order. NEPAL reversed is L-A-P-E-N, giving LAPEN.'),

            Q('Coding–Decoding', 'In a certain code, MOUSE is written as DRTNL. How is HORSE written in that code?',
                ['DRQNG', 'DRQNF', 'CRQNG', 'DRQMG'], 0,
                'The word is reversed and then each letter moves one step backward: MOUSE reversed is ESUOM, and E-1=D, S-1=R, U-1=T, O-1=N, M-1=L. So HORSE reversed is ESROH, and E-1=D, S-1=R, R-1=Q, O-1=N, H-1=G, giving DRQNG.'),

            Q('Coding–Decoding', 'In a certain code, COMPUTER is written as RETUPMOC. How is KEYBOARD written in that code?',
                ['DRAOBYEK', 'DRAOBEYK', 'DRABOYEK', 'DROABYEK'], 0,
                'The word is written in reverse order. KEYBOARD reversed is D-R-A-O-B-Y-E-K, giving DRAOBYEK.'),

            /* ---------- Letter coding: opposite (complementary) letters (5) ---------- */

            Q('Coding–Decoding', 'In a certain code, LIGHT is written as ORTSG. How is DARK written in that code?',
                ['WZIP', 'WZIQ', 'VZIP', 'WYIP'], 0,
                'Each letter is replaced by its opposite letter (A-Z, B-Y, ... position + code = 27): L(12)-O(15), I(9)-R(18), G(7)-T(20), H(8)-S(19), T-G. So D(4)-W(23), A(1)-Z(26), R(18)-I(9), K(11)-P(16), giving WZIP.'),

            Q('Coding–Decoding', 'If GOOD is coded as TLLW, then BAD is coded as:',
                ['YZW', 'YZV', 'XZW', 'YAW'], 0,
                'Each letter is replaced by its opposite letter (sum of positions = 27): G(7)-T(20), O(15)-L(12), D(4)-W(23). So B(2)-Y(25), A(1)-Z(26), D(4)-W(23), giving YZW.'),

            Q('Coding–Decoding', 'In a certain code, SUN is written as HFM. How is MOON written in that code?',
                ['NLLM', 'NLLN', 'MLLM', 'NKKM'], 0,
                'Each letter is replaced by its opposite letter: S(19)-H(8), U(21)-F(6), N(14)-M(13). So M(13)-N(14), O(15)-L(12), O-L, N-M, giving NLLM.'),

            Q('Coding–Decoding', 'In a certain code, WATER is written as DZGVI. How is EARTH written in that code?',
                ['VZIGS', 'VZIGH', 'UZIGS', 'VYIGS'], 0,
                'Each letter is replaced by its opposite letter: W(23)-D(4), A(1)-Z(26), T(20)-G(7), E(5)-V(22), R(18)-I(9). So E-V, A-Z, R-I, T-G, H(8)-S(19), giving VZIGS.'),

            Q('Coding–Decoding', 'In a certain code, PLAY is written as KOZB. How is WORK written in that code?',
                ['DLIP', 'DLIQ', 'CLIP', 'DKIP'], 0,
                'Each letter is replaced by its opposite letter: P(16)-K(11), L(12)-O(15), A(1)-Z(26), Y(25)-B(2). So W(23)-D(4), O(15)-L(12), R(18)-I(9), K(11)-P(16), giving DLIP.'),

            /* ---------- Letter coding: alternate and mixed shifts (7) ---------- */

            Q('Coding–Decoding', 'In a certain code, MOTHER is written as NNUGFQ. How is FATHER written in that code?',
                ['GZUGFQ', 'GZUGFP', 'GBUGFQ', 'GZTGFQ'], 0,
                'Alternate letters move +1 and -1: M+1=N, O-1=N, T+1=U, H-1=G, E+1=F, R-1=Q. So F+1=G, A(1)-1=Z(26), T+1=U, H-1=G, E+1=F, R-1=Q, giving GZUGFQ.'),

            Q('Coding–Decoding', 'In a certain code, SISTER is written as UGURGP. How is BROTHER written in that code?',
                ['DPQRJCT', 'DPQRJCS', 'CPQRJCT', 'DPQRICT'], 0,
                'Letters alternately move +2 and -2: S+2=U, I-2=G, S+2=U, T-2=R, E+2=G, R-2=P. So B+2=D, R-2=P, O+2=Q, T-2=R, H+2=J, E-2=C, R+2=T, giving DPQRJCT.'),

            Q('Coding–Decoding', 'In a certain code, APPLE is written as BOOKD. How is GRAPE written in that code?',
                ['HQZOD', 'HQZOC', 'GQZOD', 'HRZOD'], 0,
                'The first letter moves +1 and every other letter moves -1: A+1=B, P-1=O, P-1=O, L-1=K, E-1=D. So G+1=H, R-1=Q, A(1)-1=Z(26), P-1=O, E-1=D, giving HQZOD.'),

            Q('Coding–Decoding', 'In a certain code, SMART is written as TODVY. How is CLEAR written in that code?',
                ['DNHEW', 'DNHEV', 'CNHEW', 'DMHEW'], 0,
                'The shifts are +1, +2, +3, +4, +5: S+1=T, M+2=O, A+3=D, R+4=V, T+5=Y. So C+1=D, L+2=N, E+3=H, A+4=E, R+5=W, giving DNHEW.'),

            Q('Coding–Decoding', 'In a certain code, FISH is written as EGPD. How is BIRD written in that code?',
                ['AGOZ', 'AGOY', 'AGPZ', 'ZGOZ'], 0,
                'The shifts are -1, -2, -3, -4: F-1=E, I-2=G, S-3=P, H-4=D. So B(2)-1=A(1), I(9)-2=G(7), R(18)-3=O(15), D(4)-4=Z (0 wraps to 26), giving AGOZ.'),

            Q('Coding–Decoding', 'In a certain code, PENCIL is written as RCPAKJ. How is MARBLE written in that code?',
                ['OYTZNC', 'OYTZNB', 'NYTZNC', 'OYTZMC'], 0,
                'Letters in odd places move +2 and letters in even places move -2: P+2=R, E-2=C, N+2=P, C-2=A, I+2=K, L-2=J. So M+2=O, A(1)-2=Y(25), R+2=T, B(2)-2=Z(26), L+2=N, E-2=C, giving OYTZNC.'),

            Q('Coding–Decoding', 'In a certain code, HAND is written as FPCJ. How is FOOT written in that code?',
                ['VQQH', 'VQQG', 'HQQV', 'UQQH'], 0,
                'Every letter moves two steps forward and the result is then reversed: HAND+2 = JCPF, reversed = FPCJ. So FOOT+2 = HQQV, reversed = VQQH.'),

            /* ---------- Number coding: letter positions as numbers (9) ---------- */

            Q('Coding–Decoding', 'If A = 1, B = 2, C = 3 and so on, and DOG is coded as 4-15-7, then CAT is coded as:',
                ['3-1-20', '3-1-19', '4-1-20', '3-2-20'], 0,
                'Each letter is replaced by its position: C = 3, A = 1, T = 20, giving 3-1-20.'),

            Q('Coding–Decoding', 'If MAN is coded as 13-1-14 using alphabet positions, then BOY is coded as:',
                ['2-15-25', '2-15-24', '2-14-25', '3-15-25'], 0,
                'Each letter is replaced by its position: B = 2, O = 15, Y = 25, giving 2-15-25.'),

            Q('Coding–Decoding', 'In a code the alphabet is numbered in reverse (A = 26, B = 25, ... Z = 1), so ACE is written as 26-24-22. How is BED written?',
                ['25-22-23', '25-23-22', '2-5-4', '25-22-24'], 0,
                'Reverse numbering gives value = 27 - position: B(2) = 25, E(5) = 22, D(4) = 23, giving 25-22-23.'),

            Q('Coding–Decoding', 'If AGE is coded as 175 by writing the alphabet positions one after the other, then BAD is coded as:',
                ['214', '215', '213', '241'], 0,
                'Positions written side by side: A = 1, G = 7, E = 5 gives 175. So B = 2, A = 1, D = 4 gives 214.'),

            Q('Coding–Decoding', 'If letters are replaced by their alphabet positions (A = 1 ... Z = 26), the code 19-20-1-18 stands for:',
                ['STAR', 'STAY', 'SPAR', 'SOAP'], 0,
                '19 = S, 20 = T, 1 = A, 18 = R, giving STAR. STAY would be 19-20-1-25 and SPAR would be 19-16-1-18.'),

            Q('Coding–Decoding', 'In a certain code CAT is written as 4-2-21. How is DOG written in that code?',
                ['5-16-8', '4-15-7', '5-15-8', '5-16-7'], 0,
                'Each letter is coded as its alphabet position plus 1: C(3)+1=4, A(1)+1=2, T(20)+1=21. So D(4)+1=5, O(15)+1=16, G(7)+1=8, giving 5-16-8.'),

            Q('Coding–Decoding', 'If SUN is coded as 19-21-14, then MOON is coded as:',
                ['13-15-15-14', '13-15-15-13', '12-15-15-14', '13-14-14-15'], 0,
                'Letters are replaced by alphabet positions: M = 13, O = 15, O = 15, N = 14, giving 13-15-15-14.'),

            Q('Coding–Decoding', 'If letters are replaced by their alphabet positions, the code 3-15-4-5 stands for:',
                ['CODE', 'CAGE', 'COLD', 'CORE'], 0,
                '3 = C, 15 = O, 4 = D, 5 = E, giving CODE. COLD would be 3-15-12-4 and CORE would be 3-15-18-5.'),

            Q('Coding–Decoding', 'In a certain code the letters of a word are first reversed and then replaced by their alphabet positions, so FAN is written as 14-1-6. How is PEN written?',
                ['14-5-16', '16-5-14', '14-5-15', '13-5-16'], 0,
                'FAN reversed is NAF and N = 14, A = 1, F = 6. So PEN reversed is NEP and N = 14, E = 5, P = 16, giving 14-5-16.'),

            /* ---------- Number coding: arithmetic on letter positions (7) ---------- */

            Q('Coding–Decoding', 'If a word is coded as the sum of the alphabet positions of its letters, so that CAB is coded as 6, then BAD is coded as:',
                ['7', '6', '8', '9'], 0,
                'CAB = 3 + 1 + 2 = 6. So BAD = 2 + 1 + 4 = 7.'),

            Q('Coding–Decoding', 'If a word is coded as the product of the alphabet positions of its letters, so that FAD is coded as 24, then BAG is coded as:',
                ['14', '10', '13', '12'], 0,
                'FAD = 6 x 1 x 4 = 24. So BAG = 2 x 1 x 7 = 14.'),

            Q('Coding–Decoding', 'In a certain code CAB is written as 6-2-4. How is DAD written in that code?',
                ['8-2-8', '4-1-4', '8-1-8', '6-2-6'], 0,
                'Each letter is coded as twice its alphabet position: C(3)x2=6, A(1)x2=2, B(2)x2=4. So D(4)x2=8, A(1)x2=2, D(4)x2=8, giving 8-2-8.'),

            Q('Coding–Decoding', 'In a certain code BAD is written as 6-3-12. How is CAB written in that code?',
                ['9-3-6', '3-1-2', '9-3-4', '6-3-9'], 0,
                'Each letter is coded as three times its alphabet position: B(2)x3=6, A(1)x3=3, D(4)x3=12. So C(3)x3=9, A(1)x3=3, B(2)x3=6, giving 9-3-6.'),

            Q('Coding–Decoding', 'If SUN is coded as 54 (the sum of the alphabet positions of its letters), then MOON is coded as:',
                ['57', '56', '58', '55'], 0,
                'SUN = 19 + 21 + 14 = 54. So MOON = 13 + 15 + 15 + 14 = 57.'),

            Q('Coding–Decoding', 'If a word is coded as the sum of the alphabet positions of its first and last letters, so that CAT is coded as 23, then BOOK is coded as:',
                ['13', '15', '12', '22'], 0,
                'CAT: C(3) + T(20) = 23. So BOOK: B(2) + K(11) = 13.'),

            Q('Coding–Decoding', 'In a certain code BAD is written as 4-1-16. How is CAB written in that code?',
                ['9-1-4', '3-1-2', '9-1-2', '6-1-4'], 0,
                'Each letter is coded as the square of its alphabet position: B(2) gives 4, A(1) gives 1, D(4) gives 16. So C(3) gives 9, A(1) gives 1, B(2) gives 4, i.e. 9-1-4.'),

            /* ---------- Symbol coding (4) ---------- */

            Q('Coding–Decoding', 'If + means x, x means -, - means / and / means +, then the value of<br>16 + 4 / 2 x 6 - 3 is:',
                ['64', '66', '62', '60'], 0,
                'After substitution the expression becomes 16 x 4 + 2 - 6 / 3 = 64 + 2 - 2 = 64.'),

            Q('Coding–Decoding', 'In a certain code MAT is written as @#$ and TAP is written as $#%. How is MAP written in that code?',
                ['@#%', '@#$', '$#%', '@%#'], 0,
                'Comparing the two codes: M = @, A = #, T = $ and P = %. So MAP is written as @#%.'),

            Q('Coding–Decoding', 'If P means /, Q means x, R means + and S means -, then the value of<br>18 Q 12 P 4 R 5 S 6 is:',
                ['53', '54', '52', '55'], 0,
                'The expression becomes 18 x 12 / 4 + 5 - 6 = 216 / 4 + 5 - 6 = 54 + 5 - 6 = 53.'),

            Q('Coding–Decoding', 'In a certain code every vowel is replaced by a symbol (A = *, E = #, I = @, O = %, U = $) while consonants stay unchanged, so MOUSE is written as M%$S#. How is HOUSE written?',
                ['H%$S#', 'H$%S#', 'H%$#S', 'H%SE$'], 0,
                'H stays H, O = %, U = $, S stays S, E = #, giving H%$S#.'),

            /* ---------- Substitution coding (7) ---------- */

            Q('Coding–Decoding', 'If "sky" is called "sea", "sea" is called "river" and "river" is called "road", then where do fish live?',
                ['road', 'river', 'sea', 'sky'], 0,
                'Fish live in a river, but river is called road, so the answer is road.'),

            Q('Coding–Decoding', 'If "red" is called "blue", "blue" is called "green" and "green" is called "yellow", then what is the colour of grass?',
                ['yellow', 'green', 'blue', 'red'], 0,
                'Grass is green, but green is called yellow, so the answer is yellow.'),

            Q('Coding–Decoding', 'If "pen" is called "pencil", "pencil" is called "eraser" and "eraser" is called "sharpener", then what is used to rub out pencil marks?',
                ['sharpener', 'eraser', 'pencil', 'pen'], 0,
                'Marks are rubbed out with an eraser, but eraser is called sharpener, so the answer is sharpener.'),

            Q('Coding–Decoding', 'If "water" is called "food", "food" is called "tree", "tree" is called "sky" and "sky" is called "wall", then what do we drink when we are thirsty?',
                ['food', 'water', 'tree', 'wall'], 0,
                'We drink water, but water is called food, so the answer is food.'),

            Q('Coding–Decoding', 'If "butter" is called "oil", "oil" is called "soap" and "soap" is called "ghee", then which of these is used for bathing?',
                ['ghee', 'soap', 'oil', 'butter'], 0,
                'We bathe with soap, but soap is called ghee, so the answer is ghee.'),

            Q('Coding–Decoding', 'If "white" is called "black", "black" is called "red", "red" is called "blue" and "blue" is called "green", then what is the colour of blood?',
                ['blue', 'red', 'green', 'black'], 0,
                'Blood is red, but red is called blue, so the answer is blue.'),

            Q('Coding–Decoding', 'If "cook" is called "wash", "wash" is called "clean", "clean" is called "dry" and "dry" is called "iron", then what will you do to dirty clothes?',
                ['clean', 'wash', 'dry', 'iron'], 0,
                'Dirty clothes are washed, but wash is called clean, so the answer is clean.'),

            /* ---------- Message / sentence coding (11) ---------- */

            Q('Coding–Decoding', 'In a certain code language "pit na so" means "you are good" and "so ka re" means "good and bad". Which word in that language means "good"?',
                ['so', 'na', 'pit', 'ka'], 0,
                'The only code word common to both statements is "so" and the only word common to both meanings is "good", so so = good.'),

            Q('Coding–Decoding', 'In a certain code language "ta ka fe" means "sweet and sour", "de fe lo" means "sour red apple" and "ka mo" means "and milk". Which word means "sour"?',
                ['fe', 'ka', 'ta', 'de'], 0,
                '"fe" is common to the first and second statements, whose only common word is "sour", so fe = sour ("ka" is common to the first and third statements and means "and").'),

            Q('Coding–Decoding', 'In a certain code language "sa re ga" means "she is tall", "re ma pa" means "is he happy" and "sa ni da" means "she likes music". Which word means "she"?',
                ['sa', 're', 'ga', 'ni'], 0,
                '"sa" appears in the first and third statements, whose only common word is "she", so sa = she ("re" is common to the first and second statements and means "is").'),

            Q('Coding–Decoding', 'In a certain code language "kit lo mo" means "bring hot water", "lo si ta" means "water is cold" and "mo ta ni" means "hot cold day". Which word means "hot"?',
                ['mo', 'lo', 'ta', 'kit'], 0,
                '"mo" occurs in the first and third statements, whose only common word is "hot". Similarly lo = water and ta = cold, which leaves kit = bring.'),

            Q('Coding–Decoding', 'In a certain code language "pol tir sim" means "never tell lies", "tir tak zom" means "lies are bad" and "sim zom nak" means "tell bad news". What is the code for "tell"?',
                ['sim', 'tir', 'zom', 'pol'], 0,
                '"sim" occurs in the first and third statements, whose only common word is "tell". Also tir = lies and zom = bad, leaving pol = never.'),

            Q('Coding–Decoding', 'In a certain code language "ju ta ka" means "green big tree", "ka lo mi" means "tree has fruit" and "ta ni bo" means "big black cat". What is the code for "big"?',
                ['ta', 'ka', 'ju', 'ni'], 0,
                '"ta" occurs in the first and third statements, whose only common word is "big". Also ka = tree, which leaves ju = green.'),

            Q('Coding–Decoding', 'In a certain code language "gin nap tur" means "clouds bring rain" and "nap dor" means "bring joy". What is the code for "bring"?',
                ['nap', 'gin', 'tur', 'dor'], 0,
                'The only code word common to both statements is "nap" and the only word common to both meanings is "bring", so nap = bring.'),

            Q('Coding–Decoding', 'In a certain code language "always be happy" is written as "ka la mo" and "be good always" is written as "la ni ka". What is the code for "good"?',
                ['ni', 'la', 'ka', 'mo'], 0,
                '"ka" and "la" appear in both statements, so they stand for "always" and "be" in some order. The extra code in the second statement is "ni" and the extra word is "good", so ni = good.'),

            Q('Coding–Decoding', 'In a certain code language "she is my sister" is written as "nk sr tp mq" and "my sister is tall" is written as "sr mq tp jl". What is the code for "she"?',
                ['nk', 'jl', 'sr', 'tp'], 0,
                'The codes sr, mq and tp are common to both statements and stand for "my", "sister" and "is". The only code left in the first statement is "nk" and the only word left is "she", so nk = she.'),

            Q('Coding–Decoding', 'In a certain code language "fo ru ne" means "he is intelligent", "ru mi ta" means "is she coming" and "ne ta bo" means "intelligent coming girl". What does "ta" mean?',
                ['coming', 'she', 'intelligent', 'girl'], 0,
                '"ta" occurs in the second and third statements, whose only common word is "coming". Also ru = is and ne = intelligent, leaving mi = she and bo = girl.'),

            Q('Coding–Decoding', 'In a certain code language "zo pi ka" means "birds fly high", "pi lu" means "fly away" and "ka mo du" means "high mountain peak". Which word means "birds"?',
                ['zo', 'pi', 'ka', 'lu'], 0,
                'pi = fly (common to the first two statements) and ka = high (common to the first and third), so the remaining code "zo" must mean "birds".'),

            /* ---------- Conditional coding (6) ---------- */

            Q('Coding–Decoding', 'Letter codes: A=2, B=7, C=4, D=9, E=5, F=3, G=8, H=6, I=1, J=0. Vowels are A, E and I.<br>Conditions: (i) if the first letter is a vowel and the last is a consonant, both are coded as *; (ii) if both the first and last letters are vowels, both are coded as the code of the first letter; (iii) if the first letter is a consonant and the last is a vowel, the codes of the first and last letters are interchanged.<br>What is the code for "ABCDE"?',
                ['27492', '27495', '22492', '*7492'], 0,
                'A is a vowel and E is a vowel, so condition (ii) applies and both are coded as the code of A, which is 2. The middle letters keep their codes B=7, C=4, D=9, giving 2-7-4-9-2 = 27492.'),

            Q('Coding–Decoding', 'Letter codes: A=2, B=7, C=4, D=9, E=5, F=3, G=8, H=6, I=1, J=0. Vowels are A, E and I.<br>Conditions: (i) if the first letter is a vowel and the last is a consonant, both are coded as *; (ii) if both the first and last letters are vowels, both are coded as the code of the first letter; (iii) if the first letter is a consonant and the last is a vowel, the codes of the first and last letters are interchanged.<br>What is the code for "EBCDF"?',
                ['*749*', '57493', '*7493', '5749*'], 0,
                'E is a vowel and F is a consonant, so condition (i) applies and both end letters become *. The middle letters keep B=7, C=4, D=9, giving *-7-4-9-* = *749*.'),

            Q('Coding–Decoding', 'Letter codes: A=2, B=7, C=4, D=9, E=5, F=3, G=8, H=6, I=1, J=0. Vowels are A, E and I.<br>Conditions: (i) if the first letter is a vowel and the last is a consonant, both are coded as *; (ii) if both the first and last letters are vowels, both are coded as the code of the first letter; (iii) if the first letter is a consonant and the last is a vowel, the codes of the first and last letters are interchanged.<br>What is the code for "BCDEA"?',
                ['24957', '74952', '24952', '74957'], 0,
                'B is a consonant and A is a vowel, so condition (iii) applies and the codes of B(7) and A(2) are interchanged. The code becomes 2-4-9-5-7 = 24957.'),

            Q('Coding–Decoding', 'Letter codes: A=2, B=7, C=4, D=9, E=5, F=3, G=8, H=6, I=1, J=0. Vowels are A, E and I.<br>Conditions: (i) if the first letter is a vowel and the last is a consonant, both are coded as *; (ii) if both the first and last letters are vowels, both are coded as the code of the first letter; (iii) if the first letter is a consonant and the last is a vowel, the codes of the first and last letters are interchanged.<br>What is the code for "FGHIJ"?',
                ['38610', '38601', '36810', '*8610'], 0,
                'F and J are both consonants, so no condition applies and every letter takes its own code: F=3, G=8, H=6, I=1, J=0, giving 38610.'),

            Q('Coding–Decoding', 'Letter codes: A=2, B=7, C=4, D=9, E=5, F=3, G=8, H=6, I=1, J=0. Vowels are A, E and I.<br>Conditions: (i) if the first letter is a vowel and the last is a consonant, both are coded as *; (ii) if both the first and last letters are vowels, both are coded as the code of the first letter; (iii) if the first letter is a consonant and the last is a vowel, the codes of the first and last letters are interchanged.<br>What is the code for "IDGHA"?',
                ['19861', '19862', '*9861', '29861'], 0,
                'I is a vowel and A is a vowel, so condition (ii) applies and both are coded as the code of I, which is 1. The middle letters keep D=9, G=8, H=6, giving 1-9-8-6-1 = 19861.'),

            Q('Coding–Decoding', 'Letter codes: A=2, B=7, C=4, D=9, E=5, F=3, G=8, H=6, I=1, J=0. Vowels are A, E and I.<br>Conditions: (i) if the first letter is a vowel and the last is a consonant, both are coded as *; (ii) if both the first and last letters are vowels, both are coded as the code of the first letter; (iii) if the first letter is a consonant and the last is a vowel, the codes of the first and last letters are interchanged.<br>What is the code for "CHAIB"?',
                ['46217', '46127', '46218', '*6217'], 0,
                'C and B are both consonants, so no condition applies and every letter takes its own code: C=4, H=6, A=2, I=1, B=7, giving 46217.'),

            /* ---------- Matrix coding (4) ---------- */

            Q('Coding–Decoding', 'A letter matrix has rows numbered 0, 1, 2, 3, 4 (top to bottom) and columns numbered 5, 6, 7, 8, 9 (left to right).<br>Row 0 = A B C D E, Row 1 = F G H I J, Row 2 = K L M N O, Row 3 = P Q R S T, Row 4 = U V W X Y.<br>Each letter is coded as its row digit followed by its column digit. What is the code for "CAB"?',
                ['07-05-06', '05-06-07', '07-06-05', '06-05-07'], 0,
                'C is in row 0, column 7 = 07; A is in row 0, column 5 = 05; B is in row 0, column 6 = 06. So CAB is 07-05-06.'),

            Q('Coding–Decoding', 'A letter matrix has rows numbered 0, 1, 2, 3, 4 (top to bottom) and columns numbered 5, 6, 7, 8, 9 (left to right).<br>Row 0 = A B C D E, Row 1 = F G H I J, Row 2 = K L M N O, Row 3 = P Q R S T, Row 4 = U V W X Y.<br>Each letter is coded as its row digit followed by its column digit. What is the code for "MAT"?',
                ['27-05-39', '27-05-38', '26-05-39', '27-06-39'], 0,
                'M is in row 2, column 7 = 27; A is in row 0, column 5 = 05; T is in row 3, column 9 = 39. So MAT is 27-05-39.'),

            Q('Coding–Decoding', 'A letter matrix has rows numbered 0, 1, 2, 3, 4 (top to bottom) and columns numbered 5, 6, 7, 8, 9 (left to right).<br>Row 0 = A B C D E, Row 1 = F G H I J, Row 2 = K L M N O, Row 3 = P Q R S T, Row 4 = U V W X Y.<br>Each letter is coded as its row digit followed by its column digit. Which word is coded as 15-05-07-09?',
                ['FACE', 'CAFE', 'FADE', 'RACE'], 0,
                '15 = row 1 column 5 = F; 05 = A; 07 = C; 09 = E. The word is FACE (CAFE would be 07-05-15-09).'),

            Q('Coding–Decoding', 'A letter matrix has rows numbered 0, 1, 2, 3, 4 (top to bottom) and columns numbered 5, 6, 7, 8, 9 (left to right).<br>Row 0 = A B C D E, Row 1 = F G H I J, Row 2 = K L M N O, Row 3 = P Q R S T, Row 4 = U V W X Y.<br>Each letter is coded as its row digit followed by its column digit. What is the code for "TIGER"?',
                ['39-18-16-09-37', '39-18-16-09-38', '38-18-16-09-37', '39-19-16-09-37'], 0,
                'T = row 3 column 9 = 39; I = 18; G = 16; E = 09; R = row 3 column 7 = 37. So TIGER is 39-18-16-09-37.'),

            /* ---------- Coded inequalities (7) ---------- */

            Q('Coding–Decoding', 'If "P @ Q" means P is greater than Q, "P % Q" means P is smaller than Q and "P * Q" means P is equal to Q, then given that P @ Q and Q * R, which of the following is definitely true?',
                ['P @ R', 'P % R', 'P * R', 'R @ P'], 0,
                'P > Q and Q = R, so P > R, which is written as P @ R.'),

            Q('Coding–Decoding', 'If "M @ N" means M is greater than N, "M % N" means M is smaller than N and "M * N" means M is equal to N, then given that M % N and N % O, which of the following is definitely true?',
                ['M % O', 'M @ O', 'M * O', 'O % M'], 0,
                'M < N and N < O give M < N < O, so M < O, which is written as M % O.'),

            Q('Coding–Decoding', 'If "A $ B" means A is not less than B and "A @ B" means A is greater than B, then given that A $ B and B @ C, which of the following is definitely true?',
                ['A @ C', 'A % C', 'A * C', 'C @ A'], 0,
                'A is not less than B means A is greater than or equal to B; combined with B greater than C this gives A greater than C, i.e. A @ C.'),

            Q('Coding–Decoding', 'If "A # B" means A is not greater than B and "A % B" means A is smaller than B, then given that A # B and B % C, which of the following is definitely true?',
                ['A % C', 'A @ C', 'A * C', 'C % A'], 0,
                'A is not greater than B means A is less than or equal to B; combined with B smaller than C this gives A smaller than C, i.e. A % C.'),

            Q('Coding–Decoding', 'If "X * Y" means X is equal to Y and "Y $ Z" means Y is not less than Z, then given that X * Y and Y $ Z, which of the following is definitely true?',
                ['X $ Z', 'X % Z', 'X @ Z', 'Z @ X'], 0,
                'X = Y and Y is greater than or equal to Z, so X is greater than or equal to Z, i.e. X is not less than Z, written as X $ Z. X @ Z (strictly greater) need not be true because X may equal Z.'),

            Q('Coding–Decoding', 'If "+" means greater than, "-" means less than and "x" means equal to, then given that A + B and B x C, which of the following is definitely true?',
                ['A + C', 'A - C', 'A x C', 'C + A'], 0,
                'A > B and B = C, so A > C, which is written as A + C.'),

            Q('Coding–Decoding', 'If "P ? Q" means P is equal to Q and "Q @ R" means Q is greater than R, then given that P ? Q and Q @ R, which of the following is definitely true?',
                ['P @ R', 'R @ P', 'P ? R', 'Q @ P'], 0,
                'P = Q and Q > R, so P > R, which is written as P @ R.'),

            /* ---------- Decoding direction: code to word (6) ---------- */

            Q('Coding–Decoding', 'In a certain code CAT is written as DBU. Which word is written as EPH in that code?',
                ['DOG', 'COW', 'ELK', 'FOX'], 0,
                'The code moves each letter one step forward, so decoding moves back one step: E-1=D, P-1=O, H-1=G, giving DOG.'),

            Q('Coding–Decoding', 'In a certain code each letter is replaced by the letter two places ahead of it. Which word is written as HKUJ in that code?',
                ['FISH', 'DISH', 'WISH', 'FIST'], 0,
                'Decoding moves back two steps: H-2=F, K-2=I, U-2=S, J-2=H, giving FISH (DISH would be coded FKUJ).'),

            Q('Coding–Decoding', 'In a certain code each letter is replaced by the letter three places behind it. Which word is written as YLLH in that code?',
                ['BOOK', 'BOOT', 'LOOK', 'COOK'], 0,
                'Decoding moves three steps forward: Y(25)+3=B(2), L(12)+3=O(15), L+3=O, H(8)+3=K(11), giving BOOK (BOOT would be coded YLLQ).'),

            Q('Coding–Decoding', 'In a certain code a word is first reversed and then each letter is moved one place forward. Which word is written as QPUT in that code?',
                ['STOP', 'SPOT', 'POST', 'TOPS'], 0,
                'STOP reversed is POTS and P+1=Q, O+1=P, T+1=U, S+1=T, giving QPUT. SPOT would give UPQT and POST would give UTPQ.'),

            Q('Coding–Decoding', 'In a certain code each letter is replaced by its opposite letter (A by Z, B by Y and so on). Which word is written as TLOW in that code?',
                ['GOLD', 'GOAL', 'COLD', 'BOLD'], 0,
                'Opposite letters: T(20)-G(7), L(12)-O(15), O(15)-L(12), W(23)-D(4), giving GOLD (COLD would be coded XLOW).'),

            Q('Coding–Decoding', 'If letters are replaced by their alphabet positions (A = 1 ... Z = 26), which word is coded as 8-1-14-4?',
                ['HAND', 'HARD', 'BAND', 'LAND'], 0,
                '8 = H, 1 = A, 14 = N, 4 = D, giving HAND (HARD would be 8-1-18-4 and BAND would be 2-1-14-4).')
        ]
    });
})();
