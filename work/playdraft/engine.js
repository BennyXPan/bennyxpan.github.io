// node_modules/acorn/dist/acorn.mjs
var astralIdentifierCodes = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 7, 9, 32, 4, 318, 1, 80, 3, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 68, 8, 2, 0, 3, 0, 2, 3, 2, 4, 2, 0, 15, 1, 83, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 7, 19, 58, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 343, 9, 54, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 330, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 10, 5350, 0, 7, 14, 11465, 27, 2343, 9, 87, 9, 39, 4, 60, 6, 26, 9, 535, 9, 470, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4178, 9, 519, 45, 3, 22, 543, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 1418, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 245, 1, 2, 9, 726, 6, 110, 6, 6, 9, 4759, 9, 787719, 239];
var astralIdentifierStartCodes = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 4, 51, 13, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 8, 70, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 71, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 39, 27, 10, 22, 251, 41, 7, 1, 17, 2, 60, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 31, 9, 2, 0, 3, 0, 2, 37, 2, 0, 26, 0, 2, 0, 45, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 200, 32, 32, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 328, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 110, 18, 195, 2637, 96, 16, 1071, 18, 5, 26, 3994, 6, 582, 6842, 29, 1763, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 433, 44, 212, 63, 129, 74, 6, 0, 67, 12, 65, 1, 2, 0, 29, 6135, 9, 1237, 42, 9, 8936, 3, 2, 6, 2, 1, 2, 290, 16, 0, 30, 2, 3, 0, 15, 3, 9, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 339, 3, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 30, 7, 5, 262, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 229, 29, 3, 0, 496, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4153, 7, 221, 3, 5761, 15, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 4191];
var nonASCIIidentifierChars = "\u200C\u200D\xB7\u0300-\u036F\u0387\u0483-\u0487\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u0669\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07C0-\u07C9\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0966-\u096F\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09E6-\u09EF\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A66-\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AE6-\u0AEF\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B66-\u0B6F\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0BE6-\u0BEF\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CE6-\u0CEF\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D66-\u0D6F\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0E50-\u0E59\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0ED0-\u0ED9\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1040-\u1049\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109D\u135D-\u135F\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u18A9\u1920-\u192B\u1930-\u193B\u1946-\u194F\u19D0-\u19DA\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AB0-\u1ABD\u1ABF-\u1ACE\u1B00-\u1B04\u1B34-\u1B44\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BF3\u1C24-\u1C37\u1C40-\u1C49\u1C50-\u1C59\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u203F\u2040\u2054\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\u30FB\uA620-\uA629\uA66F\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F1\uA8FF-\uA909\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9D0-\uA9D9\uA9E5\uA9F0-\uA9F9\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA50-\uAA59\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uABF0-\uABF9\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFF10-\uFF19\uFF3F\uFF65";
var nonASCIIidentifierStartChars = "\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC";
var reservedWords = {
  3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
  5: "class enum extends super const export import",
  6: "enum",
  strict: "implements interface let package private protected public static yield",
  strictBind: "eval arguments"
};
var ecma5AndLessKeywords = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this";
var keywords$1 = {
  5: ecma5AndLessKeywords,
  "5module": ecma5AndLessKeywords + " export import",
  6: ecma5AndLessKeywords + " const class extends export import super"
};
var keywordRelationalOperator = /^in(stanceof)?$/;
var nonASCIIidentifierStart = new RegExp("[" + nonASCIIidentifierStartChars + "]");
var nonASCIIidentifier = new RegExp("[" + nonASCIIidentifierStartChars + nonASCIIidentifierChars + "]");
function isInAstralSet(code, set) {
  var pos = 65536;
  for (var i2 = 0; i2 < set.length; i2 += 2) {
    pos += set[i2];
    if (pos > code) {
      return false;
    }
    pos += set[i2 + 1];
    if (pos >= code) {
      return true;
    }
  }
  return false;
}
function isIdentifierStart(code, astral) {
  if (code < 65) {
    return code === 36;
  }
  if (code < 91) {
    return true;
  }
  if (code < 97) {
    return code === 95;
  }
  if (code < 123) {
    return true;
  }
  if (code <= 65535) {
    return code >= 170 && nonASCIIidentifierStart.test(String.fromCharCode(code));
  }
  if (astral === false) {
    return false;
  }
  return isInAstralSet(code, astralIdentifierStartCodes);
}
function isIdentifierChar(code, astral) {
  if (code < 48) {
    return code === 36;
  }
  if (code < 58) {
    return true;
  }
  if (code < 65) {
    return false;
  }
  if (code < 91) {
    return true;
  }
  if (code < 97) {
    return code === 95;
  }
  if (code < 123) {
    return true;
  }
  if (code <= 65535) {
    return code >= 170 && nonASCIIidentifier.test(String.fromCharCode(code));
  }
  if (astral === false) {
    return false;
  }
  return isInAstralSet(code, astralIdentifierStartCodes) || isInAstralSet(code, astralIdentifierCodes);
}
var TokenType = function TokenType2(label, conf) {
  if (conf === void 0) conf = {};
  this.label = label;
  this.keyword = conf.keyword;
  this.beforeExpr = !!conf.beforeExpr;
  this.startsExpr = !!conf.startsExpr;
  this.isLoop = !!conf.isLoop;
  this.isAssign = !!conf.isAssign;
  this.prefix = !!conf.prefix;
  this.postfix = !!conf.postfix;
  this.binop = conf.binop || null;
  this.updateContext = null;
};
function binop(name, prec) {
  return new TokenType(name, { beforeExpr: true, binop: prec });
}
var beforeExpr = { beforeExpr: true };
var startsExpr = { startsExpr: true };
var keywords = {};
function kw(name, options) {
  if (options === void 0) options = {};
  options.keyword = name;
  return keywords[name] = new TokenType(name, options);
}
var types$1 = {
  num: new TokenType("num", startsExpr),
  regexp: new TokenType("regexp", startsExpr),
  string: new TokenType("string", startsExpr),
  name: new TokenType("name", startsExpr),
  privateId: new TokenType("privateId", startsExpr),
  eof: new TokenType("eof"),
  // Punctuation token types.
  bracketL: new TokenType("[", { beforeExpr: true, startsExpr: true }),
  bracketR: new TokenType("]"),
  braceL: new TokenType("{", { beforeExpr: true, startsExpr: true }),
  braceR: new TokenType("}"),
  parenL: new TokenType("(", { beforeExpr: true, startsExpr: true }),
  parenR: new TokenType(")"),
  comma: new TokenType(",", beforeExpr),
  semi: new TokenType(";", beforeExpr),
  colon: new TokenType(":", beforeExpr),
  dot: new TokenType("."),
  question: new TokenType("?", beforeExpr),
  questionDot: new TokenType("?."),
  arrow: new TokenType("=>", beforeExpr),
  template: new TokenType("template"),
  invalidTemplate: new TokenType("invalidTemplate"),
  ellipsis: new TokenType("...", beforeExpr),
  backQuote: new TokenType("`", startsExpr),
  dollarBraceL: new TokenType("${", { beforeExpr: true, startsExpr: true }),
  // Operators. These carry several kinds of properties to help the
  // parser use them properly (the presence of these properties is
  // what categorizes them as operators).
  //
  // `binop`, when present, specifies that this operator is a binary
  // operator, and will refer to its precedence.
  //
  // `prefix` and `postfix` mark the operator as a prefix or postfix
  // unary operator.
  //
  // `isAssign` marks all of `=`, `+=`, `-=` etcetera, which act as
  // binary operators with a very low precedence, that should result
  // in AssignmentExpression nodes.
  eq: new TokenType("=", { beforeExpr: true, isAssign: true }),
  assign: new TokenType("_=", { beforeExpr: true, isAssign: true }),
  incDec: new TokenType("++/--", { prefix: true, postfix: true, startsExpr: true }),
  prefix: new TokenType("!/~", { beforeExpr: true, prefix: true, startsExpr: true }),
  logicalOR: binop("||", 1),
  logicalAND: binop("&&", 2),
  bitwiseOR: binop("|", 3),
  bitwiseXOR: binop("^", 4),
  bitwiseAND: binop("&", 5),
  equality: binop("==/!=/===/!==", 6),
  relational: binop("</>/<=/>=", 7),
  bitShift: binop("<</>>/>>>", 8),
  plusMin: new TokenType("+/-", { beforeExpr: true, binop: 9, prefix: true, startsExpr: true }),
  modulo: binop("%", 10),
  star: binop("*", 10),
  slash: binop("/", 10),
  starstar: new TokenType("**", { beforeExpr: true }),
  coalesce: binop("??", 1),
  // Keyword token types.
  _break: kw("break"),
  _case: kw("case", beforeExpr),
  _catch: kw("catch"),
  _continue: kw("continue"),
  _debugger: kw("debugger"),
  _default: kw("default", beforeExpr),
  _do: kw("do", { isLoop: true, beforeExpr: true }),
  _else: kw("else", beforeExpr),
  _finally: kw("finally"),
  _for: kw("for", { isLoop: true }),
  _function: kw("function", startsExpr),
  _if: kw("if"),
  _return: kw("return", beforeExpr),
  _switch: kw("switch"),
  _throw: kw("throw", beforeExpr),
  _try: kw("try"),
  _var: kw("var"),
  _const: kw("const"),
  _while: kw("while", { isLoop: true }),
  _with: kw("with"),
  _new: kw("new", { beforeExpr: true, startsExpr: true }),
  _this: kw("this", startsExpr),
  _super: kw("super", startsExpr),
  _class: kw("class", startsExpr),
  _extends: kw("extends", beforeExpr),
  _export: kw("export"),
  _import: kw("import", startsExpr),
  _null: kw("null", startsExpr),
  _true: kw("true", startsExpr),
  _false: kw("false", startsExpr),
  _in: kw("in", { beforeExpr: true, binop: 7 }),
  _instanceof: kw("instanceof", { beforeExpr: true, binop: 7 }),
  _typeof: kw("typeof", { beforeExpr: true, prefix: true, startsExpr: true }),
  _void: kw("void", { beforeExpr: true, prefix: true, startsExpr: true }),
  _delete: kw("delete", { beforeExpr: true, prefix: true, startsExpr: true })
};
var lineBreak = /\r\n?|\n|\u2028|\u2029/;
var lineBreakG = new RegExp(lineBreak.source, "g");
function isNewLine(code) {
  return code === 10 || code === 13 || code === 8232 || code === 8233;
}
function nextLineBreak(code, from, end) {
  if (end === void 0) end = code.length;
  for (var i2 = from; i2 < end; i2++) {
    var next = code.charCodeAt(i2);
    if (isNewLine(next)) {
      return i2 < end - 1 && next === 13 && code.charCodeAt(i2 + 1) === 10 ? i2 + 2 : i2 + 1;
    }
  }
  return -1;
}
var nonASCIIwhitespace = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/;
var skipWhiteSpace = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;
var ref = Object.prototype;
var hasOwnProperty = ref.hasOwnProperty;
var toString = ref.toString;
var hasOwn = Object.hasOwn || (function(obj, propName) {
  return hasOwnProperty.call(obj, propName);
});
var isArray = Array.isArray || (function(obj) {
  return toString.call(obj) === "[object Array]";
});
var regexpCache = /* @__PURE__ */ Object.create(null);
function wordsRegexp(words) {
  return regexpCache[words] || (regexpCache[words] = new RegExp("^(?:" + words.replace(/ /g, "|") + ")$"));
}
function codePointToString(code) {
  if (code <= 65535) {
    return String.fromCharCode(code);
  }
  code -= 65536;
  return String.fromCharCode((code >> 10) + 55296, (code & 1023) + 56320);
}
var loneSurrogate = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;
var Position = function Position2(line, col) {
  this.line = line;
  this.column = col;
};
Position.prototype.offset = function offset(n) {
  return new Position(this.line, this.column + n);
};
var SourceLocation = function SourceLocation2(p, start, end) {
  this.start = start;
  this.end = end;
  if (p.sourceFile !== null) {
    this.source = p.sourceFile;
  }
};
function getLineInfo(input, offset2) {
  for (var line = 1, cur = 0; ; ) {
    var nextBreak = nextLineBreak(input, cur, offset2);
    if (nextBreak < 0) {
      return new Position(line, offset2 - cur);
    }
    ++line;
    cur = nextBreak;
  }
}
var defaultOptions = {
  // `ecmaVersion` indicates the ECMAScript version to parse. Must be
  // either 3, 5, 6 (or 2015), 7 (2016), 8 (2017), 9 (2018), 10
  // (2019), 11 (2020), 12 (2021), 13 (2022), 14 (2023), or `"latest"`
  // (the latest version the library supports). This influences
  // support for strict mode, the set of reserved words, and support
  // for new syntax features.
  ecmaVersion: null,
  // `sourceType` indicates the mode the code should be parsed in.
  // Can be either `"script"` or `"module"`. This influences global
  // strict mode and parsing of `import` and `export` declarations.
  sourceType: "script",
  // `onInsertedSemicolon` can be a callback that will be called when
  // a semicolon is automatically inserted. It will be passed the
  // position of the inserted semicolon as an offset, and if
  // `locations` is enabled, it is given the location as a `{line,
  // column}` object as second argument.
  onInsertedSemicolon: null,
  // `onTrailingComma` is similar to `onInsertedSemicolon`, but for
  // trailing commas.
  onTrailingComma: null,
  // By default, reserved words are only enforced if ecmaVersion >= 5.
  // Set `allowReserved` to a boolean value to explicitly turn this on
  // an off. When this option has the value "never", reserved words
  // and keywords can also not be used as property names.
  allowReserved: null,
  // When enabled, a return at the top level is not considered an
  // error.
  allowReturnOutsideFunction: false,
  // When enabled, import/export statements are not constrained to
  // appearing at the top of the program, and an import.meta expression
  // in a script isn't considered an error.
  allowImportExportEverywhere: false,
  // By default, await identifiers are allowed to appear at the top-level scope only if ecmaVersion >= 2022.
  // When enabled, await identifiers are allowed to appear at the top-level scope,
  // but they are still not allowed in non-async functions.
  allowAwaitOutsideFunction: null,
  // When enabled, super identifiers are not constrained to
  // appearing in methods and do not raise an error when they appear elsewhere.
  allowSuperOutsideMethod: null,
  // When enabled, hashbang directive in the beginning of file is
  // allowed and treated as a line comment. Enabled by default when
  // `ecmaVersion` >= 2023.
  allowHashBang: false,
  // By default, the parser will verify that private properties are
  // only used in places where they are valid and have been declared.
  // Set this to false to turn such checks off.
  checkPrivateFields: true,
  // When `locations` is on, `loc` properties holding objects with
  // `start` and `end` properties in `{line, column}` form (with
  // line being 1-based and column 0-based) will be attached to the
  // nodes.
  locations: false,
  // A function can be passed as `onToken` option, which will
  // cause Acorn to call that function with object in the same
  // format as tokens returned from `tokenizer().getToken()`. Note
  // that you are not allowed to call the parser from the
  // callback—that will corrupt its internal state.
  onToken: null,
  // A function can be passed as `onComment` option, which will
  // cause Acorn to call that function with `(block, text, start,
  // end)` parameters whenever a comment is skipped. `block` is a
  // boolean indicating whether this is a block (`/* */`) comment,
  // `text` is the content of the comment, and `start` and `end` are
  // character offsets that denote the start and end of the comment.
  // When the `locations` option is on, two more parameters are
  // passed, the full `{line, column}` locations of the start and
  // end of the comments. Note that you are not allowed to call the
  // parser from the callback—that will corrupt its internal state.
  // When this option has an array as value, objects representing the
  // comments are pushed to it.
  onComment: null,
  // Nodes have their start and end characters offsets recorded in
  // `start` and `end` properties (directly on the node, rather than
  // the `loc` object, which holds line/column data. To also add a
  // [semi-standardized][range] `range` property holding a `[start,
  // end]` array with the same numbers, set the `ranges` option to
  // `true`.
  //
  // [range]: https://bugzilla.mozilla.org/show_bug.cgi?id=745678
  ranges: false,
  // It is possible to parse multiple files into a single AST by
  // passing the tree produced by parsing the first file as
  // `program` option in subsequent parses. This will add the
  // toplevel forms of the parsed file to the `Program` (top) node
  // of an existing parse tree.
  program: null,
  // When `locations` is on, you can pass this to record the source
  // file in every node's `loc` object.
  sourceFile: null,
  // This value, if given, is stored in every node, whether
  // `locations` is on or off.
  directSourceFile: null,
  // When enabled, parenthesized expressions are represented by
  // (non-standard) ParenthesizedExpression nodes
  preserveParens: false
};
var warnedAboutEcmaVersion = false;
function getOptions(opts) {
  var options = {};
  for (var opt in defaultOptions) {
    options[opt] = opts && hasOwn(opts, opt) ? opts[opt] : defaultOptions[opt];
  }
  if (options.ecmaVersion === "latest") {
    options.ecmaVersion = 1e8;
  } else if (options.ecmaVersion == null) {
    if (!warnedAboutEcmaVersion && typeof console === "object" && console.warn) {
      warnedAboutEcmaVersion = true;
      console.warn("Since Acorn 8.0.0, options.ecmaVersion is required.\nDefaulting to 2020, but this will stop working in the future.");
    }
    options.ecmaVersion = 11;
  } else if (options.ecmaVersion >= 2015) {
    options.ecmaVersion -= 2009;
  }
  if (options.allowReserved == null) {
    options.allowReserved = options.ecmaVersion < 5;
  }
  if (!opts || opts.allowHashBang == null) {
    options.allowHashBang = options.ecmaVersion >= 14;
  }
  if (isArray(options.onToken)) {
    var tokens = options.onToken;
    options.onToken = function(token) {
      return tokens.push(token);
    };
  }
  if (isArray(options.onComment)) {
    options.onComment = pushComment(options, options.onComment);
  }
  return options;
}
function pushComment(options, array) {
  return function(block, text, start, end, startLoc, endLoc) {
    var comment = {
      type: block ? "Block" : "Line",
      value: text,
      start,
      end
    };
    if (options.locations) {
      comment.loc = new SourceLocation(this, startLoc, endLoc);
    }
    if (options.ranges) {
      comment.range = [start, end];
    }
    array.push(comment);
  };
}
var SCOPE_TOP = 1;
var SCOPE_FUNCTION = 2;
var SCOPE_ASYNC = 4;
var SCOPE_GENERATOR = 8;
var SCOPE_ARROW = 16;
var SCOPE_SIMPLE_CATCH = 32;
var SCOPE_SUPER = 64;
var SCOPE_DIRECT_SUPER = 128;
var SCOPE_CLASS_STATIC_BLOCK = 256;
var SCOPE_CLASS_FIELD_INIT = 512;
var SCOPE_VAR = SCOPE_TOP | SCOPE_FUNCTION | SCOPE_CLASS_STATIC_BLOCK;
function functionFlags(async, generator) {
  return SCOPE_FUNCTION | (async ? SCOPE_ASYNC : 0) | (generator ? SCOPE_GENERATOR : 0);
}
var BIND_NONE = 0;
var BIND_VAR = 1;
var BIND_LEXICAL = 2;
var BIND_FUNCTION = 3;
var BIND_SIMPLE_CATCH = 4;
var BIND_OUTSIDE = 5;
var Parser = function Parser2(options, input, startPos) {
  this.options = options = getOptions(options);
  this.sourceFile = options.sourceFile;
  this.keywords = wordsRegexp(keywords$1[options.ecmaVersion >= 6 ? 6 : options.sourceType === "module" ? "5module" : 5]);
  var reserved = "";
  if (options.allowReserved !== true) {
    reserved = reservedWords[options.ecmaVersion >= 6 ? 6 : options.ecmaVersion === 5 ? 5 : 3];
    if (options.sourceType === "module") {
      reserved += " await";
    }
  }
  this.reservedWords = wordsRegexp(reserved);
  var reservedStrict = (reserved ? reserved + " " : "") + reservedWords.strict;
  this.reservedWordsStrict = wordsRegexp(reservedStrict);
  this.reservedWordsStrictBind = wordsRegexp(reservedStrict + " " + reservedWords.strictBind);
  this.input = String(input);
  this.containsEsc = false;
  if (startPos) {
    this.pos = startPos;
    this.lineStart = this.input.lastIndexOf("\n", startPos - 1) + 1;
    this.curLine = this.input.slice(0, this.lineStart).split(lineBreak).length;
  } else {
    this.pos = this.lineStart = 0;
    this.curLine = 1;
  }
  this.type = types$1.eof;
  this.value = null;
  this.start = this.end = this.pos;
  this.startLoc = this.endLoc = this.curPosition();
  this.lastTokEndLoc = this.lastTokStartLoc = null;
  this.lastTokStart = this.lastTokEnd = this.pos;
  this.context = this.initialContext();
  this.exprAllowed = true;
  this.inModule = options.sourceType === "module";
  this.strict = this.inModule || this.strictDirective(this.pos);
  this.potentialArrowAt = -1;
  this.potentialArrowInForAwait = false;
  this.yieldPos = this.awaitPos = this.awaitIdentPos = 0;
  this.labels = [];
  this.undefinedExports = /* @__PURE__ */ Object.create(null);
  if (this.pos === 0 && options.allowHashBang && this.input.slice(0, 2) === "#!") {
    this.skipLineComment(2);
  }
  this.scopeStack = [];
  this.enterScope(SCOPE_TOP);
  this.regexpState = null;
  this.privateNameStack = [];
};
var prototypeAccessors = { inFunction: { configurable: true }, inGenerator: { configurable: true }, inAsync: { configurable: true }, canAwait: { configurable: true }, allowSuper: { configurable: true }, allowDirectSuper: { configurable: true }, treatFunctionsAsVar: { configurable: true }, allowNewDotTarget: { configurable: true }, inClassStaticBlock: { configurable: true } };
Parser.prototype.parse = function parse() {
  var node = this.options.program || this.startNode();
  this.nextToken();
  return this.parseTopLevel(node);
};
prototypeAccessors.inFunction.get = function() {
  return (this.currentVarScope().flags & SCOPE_FUNCTION) > 0;
};
prototypeAccessors.inGenerator.get = function() {
  return (this.currentVarScope().flags & SCOPE_GENERATOR) > 0;
};
prototypeAccessors.inAsync.get = function() {
  return (this.currentVarScope().flags & SCOPE_ASYNC) > 0;
};
prototypeAccessors.canAwait.get = function() {
  for (var i2 = this.scopeStack.length - 1; i2 >= 0; i2--) {
    var ref2 = this.scopeStack[i2];
    var flags = ref2.flags;
    if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT)) {
      return false;
    }
    if (flags & SCOPE_FUNCTION) {
      return (flags & SCOPE_ASYNC) > 0;
    }
  }
  return this.inModule && this.options.ecmaVersion >= 13 || this.options.allowAwaitOutsideFunction;
};
prototypeAccessors.allowSuper.get = function() {
  var ref2 = this.currentThisScope();
  var flags = ref2.flags;
  return (flags & SCOPE_SUPER) > 0 || this.options.allowSuperOutsideMethod;
};
prototypeAccessors.allowDirectSuper.get = function() {
  return (this.currentThisScope().flags & SCOPE_DIRECT_SUPER) > 0;
};
prototypeAccessors.treatFunctionsAsVar.get = function() {
  return this.treatFunctionsAsVarInScope(this.currentScope());
};
prototypeAccessors.allowNewDotTarget.get = function() {
  for (var i2 = this.scopeStack.length - 1; i2 >= 0; i2--) {
    var ref2 = this.scopeStack[i2];
    var flags = ref2.flags;
    if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT) || flags & SCOPE_FUNCTION && !(flags & SCOPE_ARROW)) {
      return true;
    }
  }
  return false;
};
prototypeAccessors.inClassStaticBlock.get = function() {
  return (this.currentVarScope().flags & SCOPE_CLASS_STATIC_BLOCK) > 0;
};
Parser.extend = function extend() {
  var plugins = [], len = arguments.length;
  while (len--) plugins[len] = arguments[len];
  var cls = this;
  for (var i2 = 0; i2 < plugins.length; i2++) {
    cls = plugins[i2](cls);
  }
  return cls;
};
Parser.parse = function parse2(input, options) {
  return new this(options, input).parse();
};
Parser.parseExpressionAt = function parseExpressionAt(input, pos, options) {
  var parser = new this(options, input, pos);
  parser.nextToken();
  return parser.parseExpression();
};
Parser.tokenizer = function tokenizer(input, options) {
  return new this(options, input);
};
Object.defineProperties(Parser.prototype, prototypeAccessors);
var pp$9 = Parser.prototype;
var literal = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;
pp$9.strictDirective = function(start) {
  if (this.options.ecmaVersion < 5) {
    return false;
  }
  for (; ; ) {
    skipWhiteSpace.lastIndex = start;
    start += skipWhiteSpace.exec(this.input)[0].length;
    var match = literal.exec(this.input.slice(start));
    if (!match) {
      return false;
    }
    if ((match[1] || match[2]) === "use strict") {
      skipWhiteSpace.lastIndex = start + match[0].length;
      var spaceAfter = skipWhiteSpace.exec(this.input), end = spaceAfter.index + spaceAfter[0].length;
      var next = this.input.charAt(end);
      return next === ";" || next === "}" || lineBreak.test(spaceAfter[0]) && !(/[(`.[+\-/*%<>=,?^&]/.test(next) || next === "!" && this.input.charAt(end + 1) === "=");
    }
    start += match[0].length;
    skipWhiteSpace.lastIndex = start;
    start += skipWhiteSpace.exec(this.input)[0].length;
    if (this.input[start] === ";") {
      start++;
    }
  }
};
pp$9.eat = function(type) {
  if (this.type === type) {
    this.next();
    return true;
  } else {
    return false;
  }
};
pp$9.isContextual = function(name) {
  return this.type === types$1.name && this.value === name && !this.containsEsc;
};
pp$9.eatContextual = function(name) {
  if (!this.isContextual(name)) {
    return false;
  }
  this.next();
  return true;
};
pp$9.expectContextual = function(name) {
  if (!this.eatContextual(name)) {
    this.unexpected();
  }
};
pp$9.canInsertSemicolon = function() {
  return this.type === types$1.eof || this.type === types$1.braceR || lineBreak.test(this.input.slice(this.lastTokEnd, this.start));
};
pp$9.insertSemicolon = function() {
  if (this.canInsertSemicolon()) {
    if (this.options.onInsertedSemicolon) {
      this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc);
    }
    return true;
  }
};
pp$9.semicolon = function() {
  if (!this.eat(types$1.semi) && !this.insertSemicolon()) {
    this.unexpected();
  }
};
pp$9.afterTrailingComma = function(tokType, notNext) {
  if (this.type === tokType) {
    if (this.options.onTrailingComma) {
      this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc);
    }
    if (!notNext) {
      this.next();
    }
    return true;
  }
};
pp$9.expect = function(type) {
  this.eat(type) || this.unexpected();
};
pp$9.unexpected = function(pos) {
  this.raise(pos != null ? pos : this.start, "Unexpected token");
};
var DestructuringErrors = function DestructuringErrors2() {
  this.shorthandAssign = this.trailingComma = this.parenthesizedAssign = this.parenthesizedBind = this.doubleProto = -1;
};
pp$9.checkPatternErrors = function(refDestructuringErrors, isAssign) {
  if (!refDestructuringErrors) {
    return;
  }
  if (refDestructuringErrors.trailingComma > -1) {
    this.raiseRecoverable(refDestructuringErrors.trailingComma, "Comma is not permitted after the rest element");
  }
  var parens = isAssign ? refDestructuringErrors.parenthesizedAssign : refDestructuringErrors.parenthesizedBind;
  if (parens > -1) {
    this.raiseRecoverable(parens, isAssign ? "Assigning to rvalue" : "Parenthesized pattern");
  }
};
pp$9.checkExpressionErrors = function(refDestructuringErrors, andThrow) {
  if (!refDestructuringErrors) {
    return false;
  }
  var shorthandAssign = refDestructuringErrors.shorthandAssign;
  var doubleProto = refDestructuringErrors.doubleProto;
  if (!andThrow) {
    return shorthandAssign >= 0 || doubleProto >= 0;
  }
  if (shorthandAssign >= 0) {
    this.raise(shorthandAssign, "Shorthand property assignments are valid only in destructuring patterns");
  }
  if (doubleProto >= 0) {
    this.raiseRecoverable(doubleProto, "Redefinition of __proto__ property");
  }
};
pp$9.checkYieldAwaitInDefaultParams = function() {
  if (this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos)) {
    this.raise(this.yieldPos, "Yield expression cannot be a default value");
  }
  if (this.awaitPos) {
    this.raise(this.awaitPos, "Await expression cannot be a default value");
  }
};
pp$9.isSimpleAssignTarget = function(expr) {
  if (expr.type === "ParenthesizedExpression") {
    return this.isSimpleAssignTarget(expr.expression);
  }
  return expr.type === "Identifier" || expr.type === "MemberExpression";
};
var pp$8 = Parser.prototype;
pp$8.parseTopLevel = function(node) {
  var exports = /* @__PURE__ */ Object.create(null);
  if (!node.body) {
    node.body = [];
  }
  while (this.type !== types$1.eof) {
    var stmt = this.parseStatement(null, true, exports);
    node.body.push(stmt);
  }
  if (this.inModule) {
    for (var i2 = 0, list2 = Object.keys(this.undefinedExports); i2 < list2.length; i2 += 1) {
      var name = list2[i2];
      this.raiseRecoverable(this.undefinedExports[name].start, "Export '" + name + "' is not defined");
    }
  }
  this.adaptDirectivePrologue(node.body);
  this.next();
  node.sourceType = this.options.sourceType;
  return this.finishNode(node, "Program");
};
var loopLabel = { kind: "loop" };
var switchLabel = { kind: "switch" };
pp$8.isLet = function(context) {
  if (this.options.ecmaVersion < 6 || !this.isContextual("let")) {
    return false;
  }
  skipWhiteSpace.lastIndex = this.pos;
  var skip = skipWhiteSpace.exec(this.input);
  var next = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next);
  if (nextCh === 91 || nextCh === 92) {
    return true;
  }
  if (context) {
    return false;
  }
  if (nextCh === 123 || nextCh > 55295 && nextCh < 56320) {
    return true;
  }
  if (isIdentifierStart(nextCh, true)) {
    var pos = next + 1;
    while (isIdentifierChar(nextCh = this.input.charCodeAt(pos), true)) {
      ++pos;
    }
    if (nextCh === 92 || nextCh > 55295 && nextCh < 56320) {
      return true;
    }
    var ident = this.input.slice(next, pos);
    if (!keywordRelationalOperator.test(ident)) {
      return true;
    }
  }
  return false;
};
pp$8.isAsyncFunction = function() {
  if (this.options.ecmaVersion < 8 || !this.isContextual("async")) {
    return false;
  }
  skipWhiteSpace.lastIndex = this.pos;
  var skip = skipWhiteSpace.exec(this.input);
  var next = this.pos + skip[0].length, after;
  return !lineBreak.test(this.input.slice(this.pos, next)) && this.input.slice(next, next + 8) === "function" && (next + 8 === this.input.length || !(isIdentifierChar(after = this.input.charCodeAt(next + 8)) || after > 55295 && after < 56320));
};
pp$8.isUsingKeyword = function(isAwaitUsing, isFor) {
  if (this.options.ecmaVersion < 17 || !this.isContextual(isAwaitUsing ? "await" : "using")) {
    return false;
  }
  skipWhiteSpace.lastIndex = this.pos;
  var skip = skipWhiteSpace.exec(this.input);
  var next = this.pos + skip[0].length;
  if (lineBreak.test(this.input.slice(this.pos, next))) {
    return false;
  }
  if (isAwaitUsing) {
    var awaitEndPos = next + 5, after;
    if (this.input.slice(next, awaitEndPos) !== "using" || awaitEndPos === this.input.length || isIdentifierChar(after = this.input.charCodeAt(awaitEndPos)) || after > 55295 && after < 56320) {
      return false;
    }
    skipWhiteSpace.lastIndex = awaitEndPos;
    var skipAfterUsing = skipWhiteSpace.exec(this.input);
    if (skipAfterUsing && lineBreak.test(this.input.slice(awaitEndPos, awaitEndPos + skipAfterUsing[0].length))) {
      return false;
    }
  }
  if (isFor) {
    var ofEndPos = next + 2, after$1;
    if (this.input.slice(next, ofEndPos) === "of") {
      if (ofEndPos === this.input.length || !isIdentifierChar(after$1 = this.input.charCodeAt(ofEndPos)) && !(after$1 > 55295 && after$1 < 56320)) {
        return false;
      }
    }
  }
  var ch = this.input.charCodeAt(next);
  return isIdentifierStart(ch, true) || ch === 92;
};
pp$8.isAwaitUsing = function(isFor) {
  return this.isUsingKeyword(true, isFor);
};
pp$8.isUsing = function(isFor) {
  return this.isUsingKeyword(false, isFor);
};
pp$8.parseStatement = function(context, topLevel, exports) {
  var starttype = this.type, node = this.startNode(), kind;
  if (this.isLet(context)) {
    starttype = types$1._var;
    kind = "let";
  }
  switch (starttype) {
    case types$1._break:
    case types$1._continue:
      return this.parseBreakContinueStatement(node, starttype.keyword);
    case types$1._debugger:
      return this.parseDebuggerStatement(node);
    case types$1._do:
      return this.parseDoStatement(node);
    case types$1._for:
      return this.parseForStatement(node);
    case types$1._function:
      if (context && (this.strict || context !== "if" && context !== "label") && this.options.ecmaVersion >= 6) {
        this.unexpected();
      }
      return this.parseFunctionStatement(node, false, !context);
    case types$1._class:
      if (context) {
        this.unexpected();
      }
      return this.parseClass(node, true);
    case types$1._if:
      return this.parseIfStatement(node);
    case types$1._return:
      return this.parseReturnStatement(node);
    case types$1._switch:
      return this.parseSwitchStatement(node);
    case types$1._throw:
      return this.parseThrowStatement(node);
    case types$1._try:
      return this.parseTryStatement(node);
    case types$1._const:
    case types$1._var:
      kind = kind || this.value;
      if (context && kind !== "var") {
        this.unexpected();
      }
      return this.parseVarStatement(node, kind);
    case types$1._while:
      return this.parseWhileStatement(node);
    case types$1._with:
      return this.parseWithStatement(node);
    case types$1.braceL:
      return this.parseBlock(true, node);
    case types$1.semi:
      return this.parseEmptyStatement(node);
    case types$1._export:
    case types$1._import:
      if (this.options.ecmaVersion > 10 && starttype === types$1._import) {
        skipWhiteSpace.lastIndex = this.pos;
        var skip = skipWhiteSpace.exec(this.input);
        var next = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next);
        if (nextCh === 40 || nextCh === 46) {
          return this.parseExpressionStatement(node, this.parseExpression());
        }
      }
      if (!this.options.allowImportExportEverywhere) {
        if (!topLevel) {
          this.raise(this.start, "'import' and 'export' may only appear at the top level");
        }
        if (!this.inModule) {
          this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'");
        }
      }
      return starttype === types$1._import ? this.parseImport(node) : this.parseExport(node, exports);
    // If the statement does not start with a statement keyword or a
    // brace, it's an ExpressionStatement or LabeledStatement. We
    // simply start parsing an expression, and afterwards, if the
    // next token is a colon and the expression was a simple
    // Identifier node, we switch to interpreting it as a label.
    default:
      if (this.isAsyncFunction()) {
        if (context) {
          this.unexpected();
        }
        this.next();
        return this.parseFunctionStatement(node, true, !context);
      }
      var usingKind = this.isAwaitUsing(false) ? "await using" : this.isUsing(false) ? "using" : null;
      if (usingKind) {
        if (topLevel && this.options.sourceType === "script") {
          this.raise(this.start, "Using declaration cannot appear in the top level when source type is `script`");
        }
        if (usingKind === "await using") {
          if (!this.canAwait) {
            this.raise(this.start, "Await using cannot appear outside of async function");
          }
          this.next();
        }
        this.next();
        this.parseVar(node, false, usingKind);
        this.semicolon();
        return this.finishNode(node, "VariableDeclaration");
      }
      var maybeName = this.value, expr = this.parseExpression();
      if (starttype === types$1.name && expr.type === "Identifier" && this.eat(types$1.colon)) {
        return this.parseLabeledStatement(node, maybeName, expr, context);
      } else {
        return this.parseExpressionStatement(node, expr);
      }
  }
};
pp$8.parseBreakContinueStatement = function(node, keyword) {
  var isBreak = keyword === "break";
  this.next();
  if (this.eat(types$1.semi) || this.insertSemicolon()) {
    node.label = null;
  } else if (this.type !== types$1.name) {
    this.unexpected();
  } else {
    node.label = this.parseIdent();
    this.semicolon();
  }
  var i2 = 0;
  for (; i2 < this.labels.length; ++i2) {
    var lab = this.labels[i2];
    if (node.label == null || lab.name === node.label.name) {
      if (lab.kind != null && (isBreak || lab.kind === "loop")) {
        break;
      }
      if (node.label && isBreak) {
        break;
      }
    }
  }
  if (i2 === this.labels.length) {
    this.raise(node.start, "Unsyntactic " + keyword);
  }
  return this.finishNode(node, isBreak ? "BreakStatement" : "ContinueStatement");
};
pp$8.parseDebuggerStatement = function(node) {
  this.next();
  this.semicolon();
  return this.finishNode(node, "DebuggerStatement");
};
pp$8.parseDoStatement = function(node) {
  this.next();
  this.labels.push(loopLabel);
  node.body = this.parseStatement("do");
  this.labels.pop();
  this.expect(types$1._while);
  node.test = this.parseParenExpression();
  if (this.options.ecmaVersion >= 6) {
    this.eat(types$1.semi);
  } else {
    this.semicolon();
  }
  return this.finishNode(node, "DoWhileStatement");
};
pp$8.parseForStatement = function(node) {
  this.next();
  var awaitAt = this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await") ? this.lastTokStart : -1;
  this.labels.push(loopLabel);
  this.enterScope(0);
  this.expect(types$1.parenL);
  if (this.type === types$1.semi) {
    if (awaitAt > -1) {
      this.unexpected(awaitAt);
    }
    return this.parseFor(node, null);
  }
  var isLet = this.isLet();
  if (this.type === types$1._var || this.type === types$1._const || isLet) {
    var init$1 = this.startNode(), kind = isLet ? "let" : this.value;
    this.next();
    this.parseVar(init$1, true, kind);
    this.finishNode(init$1, "VariableDeclaration");
    return this.parseForAfterInit(node, init$1, awaitAt);
  }
  var startsWithLet = this.isContextual("let"), isForOf = false;
  var usingKind = this.isUsing(true) ? "using" : this.isAwaitUsing(true) ? "await using" : null;
  if (usingKind) {
    var init$2 = this.startNode();
    this.next();
    if (usingKind === "await using") {
      this.next();
    }
    this.parseVar(init$2, true, usingKind);
    this.finishNode(init$2, "VariableDeclaration");
    return this.parseForAfterInit(node, init$2, awaitAt);
  }
  var containsEsc = this.containsEsc;
  var refDestructuringErrors = new DestructuringErrors();
  var initPos = this.start;
  var init = awaitAt > -1 ? this.parseExprSubscripts(refDestructuringErrors, "await") : this.parseExpression(true, refDestructuringErrors);
  if (this.type === types$1._in || (isForOf = this.options.ecmaVersion >= 6 && this.isContextual("of"))) {
    if (awaitAt > -1) {
      if (this.type === types$1._in) {
        this.unexpected(awaitAt);
      }
      node.await = true;
    } else if (isForOf && this.options.ecmaVersion >= 8) {
      if (init.start === initPos && !containsEsc && init.type === "Identifier" && init.name === "async") {
        this.unexpected();
      } else if (this.options.ecmaVersion >= 9) {
        node.await = false;
      }
    }
    if (startsWithLet && isForOf) {
      this.raise(init.start, "The left-hand side of a for-of loop may not start with 'let'.");
    }
    this.toAssignable(init, false, refDestructuringErrors);
    this.checkLValPattern(init);
    return this.parseForIn(node, init);
  } else {
    this.checkExpressionErrors(refDestructuringErrors, true);
  }
  if (awaitAt > -1) {
    this.unexpected(awaitAt);
  }
  return this.parseFor(node, init);
};
pp$8.parseForAfterInit = function(node, init, awaitAt) {
  if ((this.type === types$1._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) && init.declarations.length === 1) {
    if (this.options.ecmaVersion >= 9) {
      if (this.type === types$1._in) {
        if (awaitAt > -1) {
          this.unexpected(awaitAt);
        }
      } else {
        node.await = awaitAt > -1;
      }
    }
    return this.parseForIn(node, init);
  }
  if (awaitAt > -1) {
    this.unexpected(awaitAt);
  }
  return this.parseFor(node, init);
};
pp$8.parseFunctionStatement = function(node, isAsync, declarationPosition) {
  this.next();
  return this.parseFunction(node, FUNC_STATEMENT | (declarationPosition ? 0 : FUNC_HANGING_STATEMENT), false, isAsync);
};
pp$8.parseIfStatement = function(node) {
  this.next();
  node.test = this.parseParenExpression();
  node.consequent = this.parseStatement("if");
  node.alternate = this.eat(types$1._else) ? this.parseStatement("if") : null;
  return this.finishNode(node, "IfStatement");
};
pp$8.parseReturnStatement = function(node) {
  if (!this.inFunction && !this.options.allowReturnOutsideFunction) {
    this.raise(this.start, "'return' outside of function");
  }
  this.next();
  if (this.eat(types$1.semi) || this.insertSemicolon()) {
    node.argument = null;
  } else {
    node.argument = this.parseExpression();
    this.semicolon();
  }
  return this.finishNode(node, "ReturnStatement");
};
pp$8.parseSwitchStatement = function(node) {
  this.next();
  node.discriminant = this.parseParenExpression();
  node.cases = [];
  this.expect(types$1.braceL);
  this.labels.push(switchLabel);
  this.enterScope(0);
  var cur;
  for (var sawDefault = false; this.type !== types$1.braceR; ) {
    if (this.type === types$1._case || this.type === types$1._default) {
      var isCase = this.type === types$1._case;
      if (cur) {
        this.finishNode(cur, "SwitchCase");
      }
      node.cases.push(cur = this.startNode());
      cur.consequent = [];
      this.next();
      if (isCase) {
        cur.test = this.parseExpression();
      } else {
        if (sawDefault) {
          this.raiseRecoverable(this.lastTokStart, "Multiple default clauses");
        }
        sawDefault = true;
        cur.test = null;
      }
      this.expect(types$1.colon);
    } else {
      if (!cur) {
        this.unexpected();
      }
      cur.consequent.push(this.parseStatement(null));
    }
  }
  this.exitScope();
  if (cur) {
    this.finishNode(cur, "SwitchCase");
  }
  this.next();
  this.labels.pop();
  return this.finishNode(node, "SwitchStatement");
};
pp$8.parseThrowStatement = function(node) {
  this.next();
  if (lineBreak.test(this.input.slice(this.lastTokEnd, this.start))) {
    this.raise(this.lastTokEnd, "Illegal newline after throw");
  }
  node.argument = this.parseExpression();
  this.semicolon();
  return this.finishNode(node, "ThrowStatement");
};
var empty$1 = [];
pp$8.parseCatchClauseParam = function() {
  var param = this.parseBindingAtom();
  var simple2 = param.type === "Identifier";
  this.enterScope(simple2 ? SCOPE_SIMPLE_CATCH : 0);
  this.checkLValPattern(param, simple2 ? BIND_SIMPLE_CATCH : BIND_LEXICAL);
  this.expect(types$1.parenR);
  return param;
};
pp$8.parseTryStatement = function(node) {
  this.next();
  node.block = this.parseBlock();
  node.handler = null;
  if (this.type === types$1._catch) {
    var clause = this.startNode();
    this.next();
    if (this.eat(types$1.parenL)) {
      clause.param = this.parseCatchClauseParam();
    } else {
      if (this.options.ecmaVersion < 10) {
        this.unexpected();
      }
      clause.param = null;
      this.enterScope(0);
    }
    clause.body = this.parseBlock(false);
    this.exitScope();
    node.handler = this.finishNode(clause, "CatchClause");
  }
  node.finalizer = this.eat(types$1._finally) ? this.parseBlock() : null;
  if (!node.handler && !node.finalizer) {
    this.raise(node.start, "Missing catch or finally clause");
  }
  return this.finishNode(node, "TryStatement");
};
pp$8.parseVarStatement = function(node, kind, allowMissingInitializer) {
  this.next();
  this.parseVar(node, false, kind, allowMissingInitializer);
  this.semicolon();
  return this.finishNode(node, "VariableDeclaration");
};
pp$8.parseWhileStatement = function(node) {
  this.next();
  node.test = this.parseParenExpression();
  this.labels.push(loopLabel);
  node.body = this.parseStatement("while");
  this.labels.pop();
  return this.finishNode(node, "WhileStatement");
};
pp$8.parseWithStatement = function(node) {
  if (this.strict) {
    this.raise(this.start, "'with' in strict mode");
  }
  this.next();
  node.object = this.parseParenExpression();
  node.body = this.parseStatement("with");
  return this.finishNode(node, "WithStatement");
};
pp$8.parseEmptyStatement = function(node) {
  this.next();
  return this.finishNode(node, "EmptyStatement");
};
pp$8.parseLabeledStatement = function(node, maybeName, expr, context) {
  for (var i$1 = 0, list2 = this.labels; i$1 < list2.length; i$1 += 1) {
    var label = list2[i$1];
    if (label.name === maybeName) {
      this.raise(expr.start, "Label '" + maybeName + "' is already declared");
    }
  }
  var kind = this.type.isLoop ? "loop" : this.type === types$1._switch ? "switch" : null;
  for (var i2 = this.labels.length - 1; i2 >= 0; i2--) {
    var label$1 = this.labels[i2];
    if (label$1.statementStart === node.start) {
      label$1.statementStart = this.start;
      label$1.kind = kind;
    } else {
      break;
    }
  }
  this.labels.push({ name: maybeName, kind, statementStart: this.start });
  node.body = this.parseStatement(context ? context.indexOf("label") === -1 ? context + "label" : context : "label");
  this.labels.pop();
  node.label = expr;
  return this.finishNode(node, "LabeledStatement");
};
pp$8.parseExpressionStatement = function(node, expr) {
  node.expression = expr;
  this.semicolon();
  return this.finishNode(node, "ExpressionStatement");
};
pp$8.parseBlock = function(createNewLexicalScope, node, exitStrict) {
  if (createNewLexicalScope === void 0) createNewLexicalScope = true;
  if (node === void 0) node = this.startNode();
  node.body = [];
  this.expect(types$1.braceL);
  if (createNewLexicalScope) {
    this.enterScope(0);
  }
  while (this.type !== types$1.braceR) {
    var stmt = this.parseStatement(null);
    node.body.push(stmt);
  }
  if (exitStrict) {
    this.strict = false;
  }
  this.next();
  if (createNewLexicalScope) {
    this.exitScope();
  }
  return this.finishNode(node, "BlockStatement");
};
pp$8.parseFor = function(node, init) {
  node.init = init;
  this.expect(types$1.semi);
  node.test = this.type === types$1.semi ? null : this.parseExpression();
  this.expect(types$1.semi);
  node.update = this.type === types$1.parenR ? null : this.parseExpression();
  this.expect(types$1.parenR);
  node.body = this.parseStatement("for");
  this.exitScope();
  this.labels.pop();
  return this.finishNode(node, "ForStatement");
};
pp$8.parseForIn = function(node, init) {
  var isForIn = this.type === types$1._in;
  this.next();
  if (init.type === "VariableDeclaration" && init.declarations[0].init != null && (!isForIn || this.options.ecmaVersion < 8 || this.strict || init.kind !== "var" || init.declarations[0].id.type !== "Identifier")) {
    this.raise(
      init.start,
      (isForIn ? "for-in" : "for-of") + " loop variable declaration may not have an initializer"
    );
  }
  node.left = init;
  node.right = isForIn ? this.parseExpression() : this.parseMaybeAssign();
  this.expect(types$1.parenR);
  node.body = this.parseStatement("for");
  this.exitScope();
  this.labels.pop();
  return this.finishNode(node, isForIn ? "ForInStatement" : "ForOfStatement");
};
pp$8.parseVar = function(node, isFor, kind, allowMissingInitializer) {
  node.declarations = [];
  node.kind = kind;
  for (; ; ) {
    var decl = this.startNode();
    this.parseVarId(decl, kind);
    if (this.eat(types$1.eq)) {
      decl.init = this.parseMaybeAssign(isFor);
    } else if (!allowMissingInitializer && kind === "const" && !(this.type === types$1._in || this.options.ecmaVersion >= 6 && this.isContextual("of"))) {
      this.unexpected();
    } else if (!allowMissingInitializer && (kind === "using" || kind === "await using") && this.options.ecmaVersion >= 17 && this.type !== types$1._in && !this.isContextual("of")) {
      this.raise(this.lastTokEnd, "Missing initializer in " + kind + " declaration");
    } else if (!allowMissingInitializer && decl.id.type !== "Identifier" && !(isFor && (this.type === types$1._in || this.isContextual("of")))) {
      this.raise(this.lastTokEnd, "Complex binding patterns require an initialization value");
    } else {
      decl.init = null;
    }
    node.declarations.push(this.finishNode(decl, "VariableDeclarator"));
    if (!this.eat(types$1.comma)) {
      break;
    }
  }
  return node;
};
pp$8.parseVarId = function(decl, kind) {
  decl.id = kind === "using" || kind === "await using" ? this.parseIdent() : this.parseBindingAtom();
  this.checkLValPattern(decl.id, kind === "var" ? BIND_VAR : BIND_LEXICAL, false);
};
var FUNC_STATEMENT = 1;
var FUNC_HANGING_STATEMENT = 2;
var FUNC_NULLABLE_ID = 4;
pp$8.parseFunction = function(node, statement, allowExpressionBody, isAsync, forInit) {
  this.initFunction(node);
  if (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !isAsync) {
    if (this.type === types$1.star && statement & FUNC_HANGING_STATEMENT) {
      this.unexpected();
    }
    node.generator = this.eat(types$1.star);
  }
  if (this.options.ecmaVersion >= 8) {
    node.async = !!isAsync;
  }
  if (statement & FUNC_STATEMENT) {
    node.id = statement & FUNC_NULLABLE_ID && this.type !== types$1.name ? null : this.parseIdent();
    if (node.id && !(statement & FUNC_HANGING_STATEMENT)) {
      this.checkLValSimple(node.id, this.strict || node.generator || node.async ? this.treatFunctionsAsVar ? BIND_VAR : BIND_LEXICAL : BIND_FUNCTION);
    }
  }
  var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  this.enterScope(functionFlags(node.async, node.generator));
  if (!(statement & FUNC_STATEMENT)) {
    node.id = this.type === types$1.name ? this.parseIdent() : null;
  }
  this.parseFunctionParams(node);
  this.parseFunctionBody(node, allowExpressionBody, false, forInit);
  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, statement & FUNC_STATEMENT ? "FunctionDeclaration" : "FunctionExpression");
};
pp$8.parseFunctionParams = function(node) {
  this.expect(types$1.parenL);
  node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
  this.checkYieldAwaitInDefaultParams();
};
pp$8.parseClass = function(node, isStatement) {
  this.next();
  var oldStrict = this.strict;
  this.strict = true;
  this.parseClassId(node, isStatement);
  this.parseClassSuper(node);
  var privateNameMap = this.enterClassBody();
  var classBody = this.startNode();
  var hadConstructor = false;
  classBody.body = [];
  this.expect(types$1.braceL);
  while (this.type !== types$1.braceR) {
    var element = this.parseClassElement(node.superClass !== null);
    if (element) {
      classBody.body.push(element);
      if (element.type === "MethodDefinition" && element.kind === "constructor") {
        if (hadConstructor) {
          this.raiseRecoverable(element.start, "Duplicate constructor in the same class");
        }
        hadConstructor = true;
      } else if (element.key && element.key.type === "PrivateIdentifier" && isPrivateNameConflicted(privateNameMap, element)) {
        this.raiseRecoverable(element.key.start, "Identifier '#" + element.key.name + "' has already been declared");
      }
    }
  }
  this.strict = oldStrict;
  this.next();
  node.body = this.finishNode(classBody, "ClassBody");
  this.exitClassBody();
  return this.finishNode(node, isStatement ? "ClassDeclaration" : "ClassExpression");
};
pp$8.parseClassElement = function(constructorAllowsSuper) {
  if (this.eat(types$1.semi)) {
    return null;
  }
  var ecmaVersion2 = this.options.ecmaVersion;
  var node = this.startNode();
  var keyName2 = "";
  var isGenerator = false;
  var isAsync = false;
  var kind = "method";
  var isStatic = false;
  if (this.eatContextual("static")) {
    if (ecmaVersion2 >= 13 && this.eat(types$1.braceL)) {
      this.parseClassStaticBlock(node);
      return node;
    }
    if (this.isClassElementNameStart() || this.type === types$1.star) {
      isStatic = true;
    } else {
      keyName2 = "static";
    }
  }
  node.static = isStatic;
  if (!keyName2 && ecmaVersion2 >= 8 && this.eatContextual("async")) {
    if ((this.isClassElementNameStart() || this.type === types$1.star) && !this.canInsertSemicolon()) {
      isAsync = true;
    } else {
      keyName2 = "async";
    }
  }
  if (!keyName2 && (ecmaVersion2 >= 9 || !isAsync) && this.eat(types$1.star)) {
    isGenerator = true;
  }
  if (!keyName2 && !isAsync && !isGenerator) {
    var lastValue = this.value;
    if (this.eatContextual("get") || this.eatContextual("set")) {
      if (this.isClassElementNameStart()) {
        kind = lastValue;
      } else {
        keyName2 = lastValue;
      }
    }
  }
  if (keyName2) {
    node.computed = false;
    node.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc);
    node.key.name = keyName2;
    this.finishNode(node.key, "Identifier");
  } else {
    this.parseClassElementName(node);
  }
  if (ecmaVersion2 < 13 || this.type === types$1.parenL || kind !== "method" || isGenerator || isAsync) {
    var isConstructor = !node.static && checkKeyName(node, "constructor");
    var allowsDirectSuper = isConstructor && constructorAllowsSuper;
    if (isConstructor && kind !== "method") {
      this.raise(node.key.start, "Constructor can't have get/set modifier");
    }
    node.kind = isConstructor ? "constructor" : kind;
    this.parseClassMethod(node, isGenerator, isAsync, allowsDirectSuper);
  } else {
    this.parseClassField(node);
  }
  return node;
};
pp$8.isClassElementNameStart = function() {
  return this.type === types$1.name || this.type === types$1.privateId || this.type === types$1.num || this.type === types$1.string || this.type === types$1.bracketL || this.type.keyword;
};
pp$8.parseClassElementName = function(element) {
  if (this.type === types$1.privateId) {
    if (this.value === "constructor") {
      this.raise(this.start, "Classes can't have an element named '#constructor'");
    }
    element.computed = false;
    element.key = this.parsePrivateIdent();
  } else {
    this.parsePropertyName(element);
  }
};
pp$8.parseClassMethod = function(method, isGenerator, isAsync, allowsDirectSuper) {
  var key = method.key;
  if (method.kind === "constructor") {
    if (isGenerator) {
      this.raise(key.start, "Constructor can't be a generator");
    }
    if (isAsync) {
      this.raise(key.start, "Constructor can't be an async method");
    }
  } else if (method.static && checkKeyName(method, "prototype")) {
    this.raise(key.start, "Classes may not have a static property named prototype");
  }
  var value2 = method.value = this.parseMethod(isGenerator, isAsync, allowsDirectSuper);
  if (method.kind === "get" && value2.params.length !== 0) {
    this.raiseRecoverable(value2.start, "getter should have no params");
  }
  if (method.kind === "set" && value2.params.length !== 1) {
    this.raiseRecoverable(value2.start, "setter should have exactly one param");
  }
  if (method.kind === "set" && value2.params[0].type === "RestElement") {
    this.raiseRecoverable(value2.params[0].start, "Setter cannot use rest params");
  }
  return this.finishNode(method, "MethodDefinition");
};
pp$8.parseClassField = function(field2) {
  if (checkKeyName(field2, "constructor")) {
    this.raise(field2.key.start, "Classes can't have a field named 'constructor'");
  } else if (field2.static && checkKeyName(field2, "prototype")) {
    this.raise(field2.key.start, "Classes can't have a static field named 'prototype'");
  }
  if (this.eat(types$1.eq)) {
    this.enterScope(SCOPE_CLASS_FIELD_INIT | SCOPE_SUPER);
    field2.value = this.parseMaybeAssign();
    this.exitScope();
  } else {
    field2.value = null;
  }
  this.semicolon();
  return this.finishNode(field2, "PropertyDefinition");
};
pp$8.parseClassStaticBlock = function(node) {
  node.body = [];
  var oldLabels = this.labels;
  this.labels = [];
  this.enterScope(SCOPE_CLASS_STATIC_BLOCK | SCOPE_SUPER);
  while (this.type !== types$1.braceR) {
    var stmt = this.parseStatement(null);
    node.body.push(stmt);
  }
  this.next();
  this.exitScope();
  this.labels = oldLabels;
  return this.finishNode(node, "StaticBlock");
};
pp$8.parseClassId = function(node, isStatement) {
  if (this.type === types$1.name) {
    node.id = this.parseIdent();
    if (isStatement) {
      this.checkLValSimple(node.id, BIND_LEXICAL, false);
    }
  } else {
    if (isStatement === true) {
      this.unexpected();
    }
    node.id = null;
  }
};
pp$8.parseClassSuper = function(node) {
  node.superClass = this.eat(types$1._extends) ? this.parseExprSubscripts(null, false) : null;
};
pp$8.enterClassBody = function() {
  var element = { declared: /* @__PURE__ */ Object.create(null), used: [] };
  this.privateNameStack.push(element);
  return element.declared;
};
pp$8.exitClassBody = function() {
  var ref2 = this.privateNameStack.pop();
  var declared = ref2.declared;
  var used = ref2.used;
  if (!this.options.checkPrivateFields) {
    return;
  }
  var len = this.privateNameStack.length;
  var parent = len === 0 ? null : this.privateNameStack[len - 1];
  for (var i2 = 0; i2 < used.length; ++i2) {
    var id = used[i2];
    if (!hasOwn(declared, id.name)) {
      if (parent) {
        parent.used.push(id);
      } else {
        this.raiseRecoverable(id.start, "Private field '#" + id.name + "' must be declared in an enclosing class");
      }
    }
  }
};
function isPrivateNameConflicted(privateNameMap, element) {
  var name = element.key.name;
  var curr = privateNameMap[name];
  var next = "true";
  if (element.type === "MethodDefinition" && (element.kind === "get" || element.kind === "set")) {
    next = (element.static ? "s" : "i") + element.kind;
  }
  if (curr === "iget" && next === "iset" || curr === "iset" && next === "iget" || curr === "sget" && next === "sset" || curr === "sset" && next === "sget") {
    privateNameMap[name] = "true";
    return false;
  } else if (!curr) {
    privateNameMap[name] = next;
    return false;
  } else {
    return true;
  }
}
function checkKeyName(node, name) {
  var computed = node.computed;
  var key = node.key;
  return !computed && (key.type === "Identifier" && key.name === name || key.type === "Literal" && key.value === name);
}
pp$8.parseExportAllDeclaration = function(node, exports) {
  if (this.options.ecmaVersion >= 11) {
    if (this.eatContextual("as")) {
      node.exported = this.parseModuleExportName();
      this.checkExport(exports, node.exported, this.lastTokStart);
    } else {
      node.exported = null;
    }
  }
  this.expectContextual("from");
  if (this.type !== types$1.string) {
    this.unexpected();
  }
  node.source = this.parseExprAtom();
  if (this.options.ecmaVersion >= 16) {
    node.attributes = this.parseWithClause();
  }
  this.semicolon();
  return this.finishNode(node, "ExportAllDeclaration");
};
pp$8.parseExport = function(node, exports) {
  this.next();
  if (this.eat(types$1.star)) {
    return this.parseExportAllDeclaration(node, exports);
  }
  if (this.eat(types$1._default)) {
    this.checkExport(exports, "default", this.lastTokStart);
    node.declaration = this.parseExportDefaultDeclaration();
    return this.finishNode(node, "ExportDefaultDeclaration");
  }
  if (this.shouldParseExportStatement()) {
    node.declaration = this.parseExportDeclaration(node);
    if (node.declaration.type === "VariableDeclaration") {
      this.checkVariableExport(exports, node.declaration.declarations);
    } else {
      this.checkExport(exports, node.declaration.id, node.declaration.id.start);
    }
    node.specifiers = [];
    node.source = null;
    if (this.options.ecmaVersion >= 16) {
      node.attributes = [];
    }
  } else {
    node.declaration = null;
    node.specifiers = this.parseExportSpecifiers(exports);
    if (this.eatContextual("from")) {
      if (this.type !== types$1.string) {
        this.unexpected();
      }
      node.source = this.parseExprAtom();
      if (this.options.ecmaVersion >= 16) {
        node.attributes = this.parseWithClause();
      }
    } else {
      for (var i2 = 0, list2 = node.specifiers; i2 < list2.length; i2 += 1) {
        var spec = list2[i2];
        this.checkUnreserved(spec.local);
        this.checkLocalExport(spec.local);
        if (spec.local.type === "Literal") {
          this.raise(spec.local.start, "A string literal cannot be used as an exported binding without `from`.");
        }
      }
      node.source = null;
      if (this.options.ecmaVersion >= 16) {
        node.attributes = [];
      }
    }
    this.semicolon();
  }
  return this.finishNode(node, "ExportNamedDeclaration");
};
pp$8.parseExportDeclaration = function(node) {
  return this.parseStatement(null);
};
pp$8.parseExportDefaultDeclaration = function() {
  var isAsync;
  if (this.type === types$1._function || (isAsync = this.isAsyncFunction())) {
    var fNode = this.startNode();
    this.next();
    if (isAsync) {
      this.next();
    }
    return this.parseFunction(fNode, FUNC_STATEMENT | FUNC_NULLABLE_ID, false, isAsync);
  } else if (this.type === types$1._class) {
    var cNode = this.startNode();
    return this.parseClass(cNode, "nullableID");
  } else {
    var declaration = this.parseMaybeAssign();
    this.semicolon();
    return declaration;
  }
};
pp$8.checkExport = function(exports, name, pos) {
  if (!exports) {
    return;
  }
  if (typeof name !== "string") {
    name = name.type === "Identifier" ? name.name : name.value;
  }
  if (hasOwn(exports, name)) {
    this.raiseRecoverable(pos, "Duplicate export '" + name + "'");
  }
  exports[name] = true;
};
pp$8.checkPatternExport = function(exports, pat) {
  var type = pat.type;
  if (type === "Identifier") {
    this.checkExport(exports, pat, pat.start);
  } else if (type === "ObjectPattern") {
    for (var i2 = 0, list2 = pat.properties; i2 < list2.length; i2 += 1) {
      var prop = list2[i2];
      this.checkPatternExport(exports, prop);
    }
  } else if (type === "ArrayPattern") {
    for (var i$1 = 0, list$1 = pat.elements; i$1 < list$1.length; i$1 += 1) {
      var elt = list$1[i$1];
      if (elt) {
        this.checkPatternExport(exports, elt);
      }
    }
  } else if (type === "Property") {
    this.checkPatternExport(exports, pat.value);
  } else if (type === "AssignmentPattern") {
    this.checkPatternExport(exports, pat.left);
  } else if (type === "RestElement") {
    this.checkPatternExport(exports, pat.argument);
  }
};
pp$8.checkVariableExport = function(exports, decls) {
  if (!exports) {
    return;
  }
  for (var i2 = 0, list2 = decls; i2 < list2.length; i2 += 1) {
    var decl = list2[i2];
    this.checkPatternExport(exports, decl.id);
  }
};
pp$8.shouldParseExportStatement = function() {
  return this.type.keyword === "var" || this.type.keyword === "const" || this.type.keyword === "class" || this.type.keyword === "function" || this.isLet() || this.isAsyncFunction();
};
pp$8.parseExportSpecifier = function(exports) {
  var node = this.startNode();
  node.local = this.parseModuleExportName();
  node.exported = this.eatContextual("as") ? this.parseModuleExportName() : node.local;
  this.checkExport(
    exports,
    node.exported,
    node.exported.start
  );
  return this.finishNode(node, "ExportSpecifier");
};
pp$8.parseExportSpecifiers = function(exports) {
  var nodes = [], first = true;
  this.expect(types$1.braceL);
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    nodes.push(this.parseExportSpecifier(exports));
  }
  return nodes;
};
pp$8.parseImport = function(node) {
  this.next();
  if (this.type === types$1.string) {
    node.specifiers = empty$1;
    node.source = this.parseExprAtom();
  } else {
    node.specifiers = this.parseImportSpecifiers();
    this.expectContextual("from");
    node.source = this.type === types$1.string ? this.parseExprAtom() : this.unexpected();
  }
  if (this.options.ecmaVersion >= 16) {
    node.attributes = this.parseWithClause();
  }
  this.semicolon();
  return this.finishNode(node, "ImportDeclaration");
};
pp$8.parseImportSpecifier = function() {
  var node = this.startNode();
  node.imported = this.parseModuleExportName();
  if (this.eatContextual("as")) {
    node.local = this.parseIdent();
  } else {
    this.checkUnreserved(node.imported);
    node.local = node.imported;
  }
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportSpecifier");
};
pp$8.parseImportDefaultSpecifier = function() {
  var node = this.startNode();
  node.local = this.parseIdent();
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportDefaultSpecifier");
};
pp$8.parseImportNamespaceSpecifier = function() {
  var node = this.startNode();
  this.next();
  this.expectContextual("as");
  node.local = this.parseIdent();
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportNamespaceSpecifier");
};
pp$8.parseImportSpecifiers = function() {
  var nodes = [], first = true;
  if (this.type === types$1.name) {
    nodes.push(this.parseImportDefaultSpecifier());
    if (!this.eat(types$1.comma)) {
      return nodes;
    }
  }
  if (this.type === types$1.star) {
    nodes.push(this.parseImportNamespaceSpecifier());
    return nodes;
  }
  this.expect(types$1.braceL);
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    nodes.push(this.parseImportSpecifier());
  }
  return nodes;
};
pp$8.parseWithClause = function() {
  var nodes = [];
  if (!this.eat(types$1._with)) {
    return nodes;
  }
  this.expect(types$1.braceL);
  var attributeKeys = {};
  var first = true;
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    var attr = this.parseImportAttribute();
    var keyName2 = attr.key.type === "Identifier" ? attr.key.name : attr.key.value;
    if (hasOwn(attributeKeys, keyName2)) {
      this.raiseRecoverable(attr.key.start, "Duplicate attribute key '" + keyName2 + "'");
    }
    attributeKeys[keyName2] = true;
    nodes.push(attr);
  }
  return nodes;
};
pp$8.parseImportAttribute = function() {
  var node = this.startNode();
  node.key = this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
  this.expect(types$1.colon);
  if (this.type !== types$1.string) {
    this.unexpected();
  }
  node.value = this.parseExprAtom();
  return this.finishNode(node, "ImportAttribute");
};
pp$8.parseModuleExportName = function() {
  if (this.options.ecmaVersion >= 13 && this.type === types$1.string) {
    var stringLiteral = this.parseLiteral(this.value);
    if (loneSurrogate.test(stringLiteral.value)) {
      this.raise(stringLiteral.start, "An export name cannot include a lone surrogate.");
    }
    return stringLiteral;
  }
  return this.parseIdent(true);
};
pp$8.adaptDirectivePrologue = function(statements) {
  for (var i2 = 0; i2 < statements.length && this.isDirectiveCandidate(statements[i2]); ++i2) {
    statements[i2].directive = statements[i2].expression.raw.slice(1, -1);
  }
};
pp$8.isDirectiveCandidate = function(statement) {
  return this.options.ecmaVersion >= 5 && statement.type === "ExpressionStatement" && statement.expression.type === "Literal" && typeof statement.expression.value === "string" && // Reject parenthesized strings.
  (this.input[statement.start] === '"' || this.input[statement.start] === "'");
};
var pp$7 = Parser.prototype;
pp$7.toAssignable = function(node, isBinding, refDestructuringErrors) {
  if (this.options.ecmaVersion >= 6 && node) {
    switch (node.type) {
      case "Identifier":
        if (this.inAsync && node.name === "await") {
          this.raise(node.start, "Cannot use 'await' as identifier inside an async function");
        }
        break;
      case "ObjectPattern":
      case "ArrayPattern":
      case "AssignmentPattern":
      case "RestElement":
        break;
      case "ObjectExpression":
        node.type = "ObjectPattern";
        if (refDestructuringErrors) {
          this.checkPatternErrors(refDestructuringErrors, true);
        }
        for (var i2 = 0, list2 = node.properties; i2 < list2.length; i2 += 1) {
          var prop = list2[i2];
          this.toAssignable(prop, isBinding);
          if (prop.type === "RestElement" && (prop.argument.type === "ArrayPattern" || prop.argument.type === "ObjectPattern")) {
            this.raise(prop.argument.start, "Unexpected token");
          }
        }
        break;
      case "Property":
        if (node.kind !== "init") {
          this.raise(node.key.start, "Object pattern can't contain getter or setter");
        }
        this.toAssignable(node.value, isBinding);
        break;
      case "ArrayExpression":
        node.type = "ArrayPattern";
        if (refDestructuringErrors) {
          this.checkPatternErrors(refDestructuringErrors, true);
        }
        this.toAssignableList(node.elements, isBinding);
        break;
      case "SpreadElement":
        node.type = "RestElement";
        this.toAssignable(node.argument, isBinding);
        if (node.argument.type === "AssignmentPattern") {
          this.raise(node.argument.start, "Rest elements cannot have a default value");
        }
        break;
      case "AssignmentExpression":
        if (node.operator !== "=") {
          this.raise(node.left.end, "Only '=' operator can be used for specifying default value.");
        }
        node.type = "AssignmentPattern";
        delete node.operator;
        this.toAssignable(node.left, isBinding);
        break;
      case "ParenthesizedExpression":
        this.toAssignable(node.expression, isBinding, refDestructuringErrors);
        break;
      case "ChainExpression":
        this.raiseRecoverable(node.start, "Optional chaining cannot appear in left-hand side");
        break;
      case "MemberExpression":
        if (!isBinding) {
          break;
        }
      default:
        this.raise(node.start, "Assigning to rvalue");
    }
  } else if (refDestructuringErrors) {
    this.checkPatternErrors(refDestructuringErrors, true);
  }
  return node;
};
pp$7.toAssignableList = function(exprList, isBinding) {
  var end = exprList.length;
  for (var i2 = 0; i2 < end; i2++) {
    var elt = exprList[i2];
    if (elt) {
      this.toAssignable(elt, isBinding);
    }
  }
  if (end) {
    var last = exprList[end - 1];
    if (this.options.ecmaVersion === 6 && isBinding && last && last.type === "RestElement" && last.argument.type !== "Identifier") {
      this.unexpected(last.argument.start);
    }
  }
  return exprList;
};
pp$7.parseSpread = function(refDestructuringErrors) {
  var node = this.startNode();
  this.next();
  node.argument = this.parseMaybeAssign(false, refDestructuringErrors);
  return this.finishNode(node, "SpreadElement");
};
pp$7.parseRestBinding = function() {
  var node = this.startNode();
  this.next();
  if (this.options.ecmaVersion === 6 && this.type !== types$1.name) {
    this.unexpected();
  }
  node.argument = this.parseBindingAtom();
  return this.finishNode(node, "RestElement");
};
pp$7.parseBindingAtom = function() {
  if (this.options.ecmaVersion >= 6) {
    switch (this.type) {
      case types$1.bracketL:
        var node = this.startNode();
        this.next();
        node.elements = this.parseBindingList(types$1.bracketR, true, true);
        return this.finishNode(node, "ArrayPattern");
      case types$1.braceL:
        return this.parseObj(true);
    }
  }
  return this.parseIdent();
};
pp$7.parseBindingList = function(close, allowEmpty, allowTrailingComma, allowModifiers) {
  var elts = [], first = true;
  while (!this.eat(close)) {
    if (first) {
      first = false;
    } else {
      this.expect(types$1.comma);
    }
    if (allowEmpty && this.type === types$1.comma) {
      elts.push(null);
    } else if (allowTrailingComma && this.afterTrailingComma(close)) {
      break;
    } else if (this.type === types$1.ellipsis) {
      var rest = this.parseRestBinding();
      this.parseBindingListItem(rest);
      elts.push(rest);
      if (this.type === types$1.comma) {
        this.raiseRecoverable(this.start, "Comma is not permitted after the rest element");
      }
      this.expect(close);
      break;
    } else {
      elts.push(this.parseAssignableListItem(allowModifiers));
    }
  }
  return elts;
};
pp$7.parseAssignableListItem = function(allowModifiers) {
  var elem = this.parseMaybeDefault(this.start, this.startLoc);
  this.parseBindingListItem(elem);
  return elem;
};
pp$7.parseBindingListItem = function(param) {
  return param;
};
pp$7.parseMaybeDefault = function(startPos, startLoc, left) {
  left = left || this.parseBindingAtom();
  if (this.options.ecmaVersion < 6 || !this.eat(types$1.eq)) {
    return left;
  }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left;
  node.right = this.parseMaybeAssign();
  return this.finishNode(node, "AssignmentPattern");
};
pp$7.checkLValSimple = function(expr, bindingType, checkClashes) {
  if (bindingType === void 0) bindingType = BIND_NONE;
  var isBind = bindingType !== BIND_NONE;
  switch (expr.type) {
    case "Identifier":
      if (this.strict && this.reservedWordsStrictBind.test(expr.name)) {
        this.raiseRecoverable(expr.start, (isBind ? "Binding " : "Assigning to ") + expr.name + " in strict mode");
      }
      if (isBind) {
        if (bindingType === BIND_LEXICAL && expr.name === "let") {
          this.raiseRecoverable(expr.start, "let is disallowed as a lexically bound name");
        }
        if (checkClashes) {
          if (hasOwn(checkClashes, expr.name)) {
            this.raiseRecoverable(expr.start, "Argument name clash");
          }
          checkClashes[expr.name] = true;
        }
        if (bindingType !== BIND_OUTSIDE) {
          this.declareName(expr.name, bindingType, expr.start);
        }
      }
      break;
    case "ChainExpression":
      this.raiseRecoverable(expr.start, "Optional chaining cannot appear in left-hand side");
      break;
    case "MemberExpression":
      if (isBind) {
        this.raiseRecoverable(expr.start, "Binding member expression");
      }
      break;
    case "ParenthesizedExpression":
      if (isBind) {
        this.raiseRecoverable(expr.start, "Binding parenthesized expression");
      }
      return this.checkLValSimple(expr.expression, bindingType, checkClashes);
    default:
      this.raise(expr.start, (isBind ? "Binding" : "Assigning to") + " rvalue");
  }
};
pp$7.checkLValPattern = function(expr, bindingType, checkClashes) {
  if (bindingType === void 0) bindingType = BIND_NONE;
  switch (expr.type) {
    case "ObjectPattern":
      for (var i2 = 0, list2 = expr.properties; i2 < list2.length; i2 += 1) {
        var prop = list2[i2];
        this.checkLValInnerPattern(prop, bindingType, checkClashes);
      }
      break;
    case "ArrayPattern":
      for (var i$1 = 0, list$1 = expr.elements; i$1 < list$1.length; i$1 += 1) {
        var elem = list$1[i$1];
        if (elem) {
          this.checkLValInnerPattern(elem, bindingType, checkClashes);
        }
      }
      break;
    default:
      this.checkLValSimple(expr, bindingType, checkClashes);
  }
};
pp$7.checkLValInnerPattern = function(expr, bindingType, checkClashes) {
  if (bindingType === void 0) bindingType = BIND_NONE;
  switch (expr.type) {
    case "Property":
      this.checkLValInnerPattern(expr.value, bindingType, checkClashes);
      break;
    case "AssignmentPattern":
      this.checkLValPattern(expr.left, bindingType, checkClashes);
      break;
    case "RestElement":
      this.checkLValPattern(expr.argument, bindingType, checkClashes);
      break;
    default:
      this.checkLValPattern(expr, bindingType, checkClashes);
  }
};
var TokContext = function TokContext2(token, isExpr, preserveSpace, override, generator) {
  this.token = token;
  this.isExpr = !!isExpr;
  this.preserveSpace = !!preserveSpace;
  this.override = override;
  this.generator = !!generator;
};
var types = {
  b_stat: new TokContext("{", false),
  b_expr: new TokContext("{", true),
  b_tmpl: new TokContext("${", false),
  p_stat: new TokContext("(", false),
  p_expr: new TokContext("(", true),
  q_tmpl: new TokContext("`", true, true, function(p) {
    return p.tryReadTemplateToken();
  }),
  f_stat: new TokContext("function", false),
  f_expr: new TokContext("function", true),
  f_expr_gen: new TokContext("function", true, false, null, true),
  f_gen: new TokContext("function", false, false, null, true)
};
var pp$6 = Parser.prototype;
pp$6.initialContext = function() {
  return [types.b_stat];
};
pp$6.curContext = function() {
  return this.context[this.context.length - 1];
};
pp$6.braceIsBlock = function(prevType) {
  var parent = this.curContext();
  if (parent === types.f_expr || parent === types.f_stat) {
    return true;
  }
  if (prevType === types$1.colon && (parent === types.b_stat || parent === types.b_expr)) {
    return !parent.isExpr;
  }
  if (prevType === types$1._return || prevType === types$1.name && this.exprAllowed) {
    return lineBreak.test(this.input.slice(this.lastTokEnd, this.start));
  }
  if (prevType === types$1._else || prevType === types$1.semi || prevType === types$1.eof || prevType === types$1.parenR || prevType === types$1.arrow) {
    return true;
  }
  if (prevType === types$1.braceL) {
    return parent === types.b_stat;
  }
  if (prevType === types$1._var || prevType === types$1._const || prevType === types$1.name) {
    return false;
  }
  return !this.exprAllowed;
};
pp$6.inGeneratorContext = function() {
  for (var i2 = this.context.length - 1; i2 >= 1; i2--) {
    var context = this.context[i2];
    if (context.token === "function") {
      return context.generator;
    }
  }
  return false;
};
pp$6.updateContext = function(prevType) {
  var update, type = this.type;
  if (type.keyword && prevType === types$1.dot) {
    this.exprAllowed = false;
  } else if (update = type.updateContext) {
    update.call(this, prevType);
  } else {
    this.exprAllowed = type.beforeExpr;
  }
};
pp$6.overrideContext = function(tokenCtx) {
  if (this.curContext() !== tokenCtx) {
    this.context[this.context.length - 1] = tokenCtx;
  }
};
types$1.parenR.updateContext = types$1.braceR.updateContext = function() {
  if (this.context.length === 1) {
    this.exprAllowed = true;
    return;
  }
  var out = this.context.pop();
  if (out === types.b_stat && this.curContext().token === "function") {
    out = this.context.pop();
  }
  this.exprAllowed = !out.isExpr;
};
types$1.braceL.updateContext = function(prevType) {
  this.context.push(this.braceIsBlock(prevType) ? types.b_stat : types.b_expr);
  this.exprAllowed = true;
};
types$1.dollarBraceL.updateContext = function() {
  this.context.push(types.b_tmpl);
  this.exprAllowed = true;
};
types$1.parenL.updateContext = function(prevType) {
  var statementParens = prevType === types$1._if || prevType === types$1._for || prevType === types$1._with || prevType === types$1._while;
  this.context.push(statementParens ? types.p_stat : types.p_expr);
  this.exprAllowed = true;
};
types$1.incDec.updateContext = function() {
};
types$1._function.updateContext = types$1._class.updateContext = function(prevType) {
  if (prevType.beforeExpr && prevType !== types$1._else && !(prevType === types$1.semi && this.curContext() !== types.p_stat) && !(prevType === types$1._return && lineBreak.test(this.input.slice(this.lastTokEnd, this.start))) && !((prevType === types$1.colon || prevType === types$1.braceL) && this.curContext() === types.b_stat)) {
    this.context.push(types.f_expr);
  } else {
    this.context.push(types.f_stat);
  }
  this.exprAllowed = false;
};
types$1.colon.updateContext = function() {
  if (this.curContext().token === "function") {
    this.context.pop();
  }
  this.exprAllowed = true;
};
types$1.backQuote.updateContext = function() {
  if (this.curContext() === types.q_tmpl) {
    this.context.pop();
  } else {
    this.context.push(types.q_tmpl);
  }
  this.exprAllowed = false;
};
types$1.star.updateContext = function(prevType) {
  if (prevType === types$1._function) {
    var index = this.context.length - 1;
    if (this.context[index] === types.f_expr) {
      this.context[index] = types.f_expr_gen;
    } else {
      this.context[index] = types.f_gen;
    }
  }
  this.exprAllowed = true;
};
types$1.name.updateContext = function(prevType) {
  var allowed = false;
  if (this.options.ecmaVersion >= 6 && prevType !== types$1.dot) {
    if (this.value === "of" && !this.exprAllowed || this.value === "yield" && this.inGeneratorContext()) {
      allowed = true;
    }
  }
  this.exprAllowed = allowed;
};
var pp$5 = Parser.prototype;
pp$5.checkPropClash = function(prop, propHash, refDestructuringErrors) {
  if (this.options.ecmaVersion >= 9 && prop.type === "SpreadElement") {
    return;
  }
  if (this.options.ecmaVersion >= 6 && (prop.computed || prop.method || prop.shorthand)) {
    return;
  }
  var key = prop.key;
  var name;
  switch (key.type) {
    case "Identifier":
      name = key.name;
      break;
    case "Literal":
      name = String(key.value);
      break;
    default:
      return;
  }
  var kind = prop.kind;
  if (this.options.ecmaVersion >= 6) {
    if (name === "__proto__" && kind === "init") {
      if (propHash.proto) {
        if (refDestructuringErrors) {
          if (refDestructuringErrors.doubleProto < 0) {
            refDestructuringErrors.doubleProto = key.start;
          }
        } else {
          this.raiseRecoverable(key.start, "Redefinition of __proto__ property");
        }
      }
      propHash.proto = true;
    }
    return;
  }
  name = "$" + name;
  var other = propHash[name];
  if (other) {
    var redefinition;
    if (kind === "init") {
      redefinition = this.strict && other.init || other.get || other.set;
    } else {
      redefinition = other.init || other[kind];
    }
    if (redefinition) {
      this.raiseRecoverable(key.start, "Redefinition of property");
    }
  } else {
    other = propHash[name] = {
      init: false,
      get: false,
      set: false
    };
  }
  other[kind] = true;
};
pp$5.parseExpression = function(forInit, refDestructuringErrors) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseMaybeAssign(forInit, refDestructuringErrors);
  if (this.type === types$1.comma) {
    var node = this.startNodeAt(startPos, startLoc);
    node.expressions = [expr];
    while (this.eat(types$1.comma)) {
      node.expressions.push(this.parseMaybeAssign(forInit, refDestructuringErrors));
    }
    return this.finishNode(node, "SequenceExpression");
  }
  return expr;
};
pp$5.parseMaybeAssign = function(forInit, refDestructuringErrors, afterLeftParse) {
  if (this.isContextual("yield")) {
    if (this.inGenerator) {
      return this.parseYield(forInit);
    } else {
      this.exprAllowed = false;
    }
  }
  var ownDestructuringErrors = false, oldParenAssign = -1, oldTrailingComma = -1, oldDoubleProto = -1;
  if (refDestructuringErrors) {
    oldParenAssign = refDestructuringErrors.parenthesizedAssign;
    oldTrailingComma = refDestructuringErrors.trailingComma;
    oldDoubleProto = refDestructuringErrors.doubleProto;
    refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
  } else {
    refDestructuringErrors = new DestructuringErrors();
    ownDestructuringErrors = true;
  }
  var startPos = this.start, startLoc = this.startLoc;
  if (this.type === types$1.parenL || this.type === types$1.name) {
    this.potentialArrowAt = this.start;
    this.potentialArrowInForAwait = forInit === "await";
  }
  var left = this.parseMaybeConditional(forInit, refDestructuringErrors);
  if (afterLeftParse) {
    left = afterLeftParse.call(this, left, startPos, startLoc);
  }
  if (this.type.isAssign) {
    var node = this.startNodeAt(startPos, startLoc);
    node.operator = this.value;
    if (this.type === types$1.eq) {
      left = this.toAssignable(left, false, refDestructuringErrors);
    }
    if (!ownDestructuringErrors) {
      refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = refDestructuringErrors.doubleProto = -1;
    }
    if (refDestructuringErrors.shorthandAssign >= left.start) {
      refDestructuringErrors.shorthandAssign = -1;
    }
    if (this.type === types$1.eq) {
      this.checkLValPattern(left);
    } else {
      this.checkLValSimple(left);
    }
    node.left = left;
    this.next();
    node.right = this.parseMaybeAssign(forInit);
    if (oldDoubleProto > -1) {
      refDestructuringErrors.doubleProto = oldDoubleProto;
    }
    return this.finishNode(node, "AssignmentExpression");
  } else {
    if (ownDestructuringErrors) {
      this.checkExpressionErrors(refDestructuringErrors, true);
    }
  }
  if (oldParenAssign > -1) {
    refDestructuringErrors.parenthesizedAssign = oldParenAssign;
  }
  if (oldTrailingComma > -1) {
    refDestructuringErrors.trailingComma = oldTrailingComma;
  }
  return left;
};
pp$5.parseMaybeConditional = function(forInit, refDestructuringErrors) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseExprOps(forInit, refDestructuringErrors);
  if (this.checkExpressionErrors(refDestructuringErrors)) {
    return expr;
  }
  if (this.eat(types$1.question)) {
    var node = this.startNodeAt(startPos, startLoc);
    node.test = expr;
    node.consequent = this.parseMaybeAssign();
    this.expect(types$1.colon);
    node.alternate = this.parseMaybeAssign(forInit);
    return this.finishNode(node, "ConditionalExpression");
  }
  return expr;
};
pp$5.parseExprOps = function(forInit, refDestructuringErrors) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseMaybeUnary(refDestructuringErrors, false, false, forInit);
  if (this.checkExpressionErrors(refDestructuringErrors)) {
    return expr;
  }
  return expr.start === startPos && expr.type === "ArrowFunctionExpression" ? expr : this.parseExprOp(expr, startPos, startLoc, -1, forInit);
};
pp$5.parseExprOp = function(left, leftStartPos, leftStartLoc, minPrec, forInit) {
  var prec = this.type.binop;
  if (prec != null && (!forInit || this.type !== types$1._in)) {
    if (prec > minPrec) {
      var logical = this.type === types$1.logicalOR || this.type === types$1.logicalAND;
      var coalesce = this.type === types$1.coalesce;
      if (coalesce) {
        prec = types$1.logicalAND.binop;
      }
      var op = this.value;
      this.next();
      var startPos = this.start, startLoc = this.startLoc;
      var right = this.parseExprOp(this.parseMaybeUnary(null, false, false, forInit), startPos, startLoc, prec, forInit);
      var node = this.buildBinary(leftStartPos, leftStartLoc, left, right, op, logical || coalesce);
      if (logical && this.type === types$1.coalesce || coalesce && (this.type === types$1.logicalOR || this.type === types$1.logicalAND)) {
        this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses");
      }
      return this.parseExprOp(node, leftStartPos, leftStartLoc, minPrec, forInit);
    }
  }
  return left;
};
pp$5.buildBinary = function(startPos, startLoc, left, right, op, logical) {
  if (right.type === "PrivateIdentifier") {
    this.raise(right.start, "Private identifier can only be left side of binary expression");
  }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left;
  node.operator = op;
  node.right = right;
  return this.finishNode(node, logical ? "LogicalExpression" : "BinaryExpression");
};
pp$5.parseMaybeUnary = function(refDestructuringErrors, sawUnary, incDec, forInit) {
  var startPos = this.start, startLoc = this.startLoc, expr;
  if (this.isContextual("await") && this.canAwait) {
    expr = this.parseAwait(forInit);
    sawUnary = true;
  } else if (this.type.prefix) {
    var node = this.startNode(), update = this.type === types$1.incDec;
    node.operator = this.value;
    node.prefix = true;
    this.next();
    node.argument = this.parseMaybeUnary(null, true, update, forInit);
    this.checkExpressionErrors(refDestructuringErrors, true);
    if (update) {
      this.checkLValSimple(node.argument);
    } else if (this.strict && node.operator === "delete" && isLocalVariableAccess(node.argument)) {
      this.raiseRecoverable(node.start, "Deleting local variable in strict mode");
    } else if (node.operator === "delete" && isPrivateFieldAccess(node.argument)) {
      this.raiseRecoverable(node.start, "Private fields can not be deleted");
    } else {
      sawUnary = true;
    }
    expr = this.finishNode(node, update ? "UpdateExpression" : "UnaryExpression");
  } else if (!sawUnary && this.type === types$1.privateId) {
    if ((forInit || this.privateNameStack.length === 0) && this.options.checkPrivateFields) {
      this.unexpected();
    }
    expr = this.parsePrivateIdent();
    if (this.type !== types$1._in) {
      this.unexpected();
    }
  } else {
    expr = this.parseExprSubscripts(refDestructuringErrors, forInit);
    if (this.checkExpressionErrors(refDestructuringErrors)) {
      return expr;
    }
    while (this.type.postfix && !this.canInsertSemicolon()) {
      var node$1 = this.startNodeAt(startPos, startLoc);
      node$1.operator = this.value;
      node$1.prefix = false;
      node$1.argument = expr;
      this.checkLValSimple(expr);
      this.next();
      expr = this.finishNode(node$1, "UpdateExpression");
    }
  }
  if (!incDec && this.eat(types$1.starstar)) {
    if (sawUnary) {
      this.unexpected(this.lastTokStart);
    } else {
      return this.buildBinary(startPos, startLoc, expr, this.parseMaybeUnary(null, false, false, forInit), "**", false);
    }
  } else {
    return expr;
  }
};
function isLocalVariableAccess(node) {
  return node.type === "Identifier" || node.type === "ParenthesizedExpression" && isLocalVariableAccess(node.expression);
}
function isPrivateFieldAccess(node) {
  return node.type === "MemberExpression" && node.property.type === "PrivateIdentifier" || node.type === "ChainExpression" && isPrivateFieldAccess(node.expression) || node.type === "ParenthesizedExpression" && isPrivateFieldAccess(node.expression);
}
pp$5.parseExprSubscripts = function(refDestructuringErrors, forInit) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseExprAtom(refDestructuringErrors, forInit);
  if (expr.type === "ArrowFunctionExpression" && this.input.slice(this.lastTokStart, this.lastTokEnd) !== ")") {
    return expr;
  }
  var result = this.parseSubscripts(expr, startPos, startLoc, false, forInit);
  if (refDestructuringErrors && result.type === "MemberExpression") {
    if (refDestructuringErrors.parenthesizedAssign >= result.start) {
      refDestructuringErrors.parenthesizedAssign = -1;
    }
    if (refDestructuringErrors.parenthesizedBind >= result.start) {
      refDestructuringErrors.parenthesizedBind = -1;
    }
    if (refDestructuringErrors.trailingComma >= result.start) {
      refDestructuringErrors.trailingComma = -1;
    }
  }
  return result;
};
pp$5.parseSubscripts = function(base, startPos, startLoc, noCalls, forInit) {
  var maybeAsyncArrow = this.options.ecmaVersion >= 8 && base.type === "Identifier" && base.name === "async" && this.lastTokEnd === base.end && !this.canInsertSemicolon() && base.end - base.start === 5 && this.potentialArrowAt === base.start;
  var optionalChained = false;
  while (true) {
    var element = this.parseSubscript(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit);
    if (element.optional) {
      optionalChained = true;
    }
    if (element === base || element.type === "ArrowFunctionExpression") {
      if (optionalChained) {
        var chainNode = this.startNodeAt(startPos, startLoc);
        chainNode.expression = element;
        element = this.finishNode(chainNode, "ChainExpression");
      }
      return element;
    }
    base = element;
  }
};
pp$5.shouldParseAsyncArrow = function() {
  return !this.canInsertSemicolon() && this.eat(types$1.arrow);
};
pp$5.parseSubscriptAsyncArrow = function(startPos, startLoc, exprList, forInit) {
  return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, true, forInit);
};
pp$5.parseSubscript = function(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit) {
  var optionalSupported = this.options.ecmaVersion >= 11;
  var optional = optionalSupported && this.eat(types$1.questionDot);
  if (noCalls && optional) {
    this.raise(this.lastTokStart, "Optional chaining cannot appear in the callee of new expressions");
  }
  var computed = this.eat(types$1.bracketL);
  if (computed || optional && this.type !== types$1.parenL && this.type !== types$1.backQuote || this.eat(types$1.dot)) {
    var node = this.startNodeAt(startPos, startLoc);
    node.object = base;
    if (computed) {
      node.property = this.parseExpression();
      this.expect(types$1.bracketR);
    } else if (this.type === types$1.privateId && base.type !== "Super") {
      node.property = this.parsePrivateIdent();
    } else {
      node.property = this.parseIdent(this.options.allowReserved !== "never");
    }
    node.computed = !!computed;
    if (optionalSupported) {
      node.optional = optional;
    }
    base = this.finishNode(node, "MemberExpression");
  } else if (!noCalls && this.eat(types$1.parenL)) {
    var refDestructuringErrors = new DestructuringErrors(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;
    var exprList = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false, refDestructuringErrors);
    if (maybeAsyncArrow && !optional && this.shouldParseAsyncArrow()) {
      this.checkPatternErrors(refDestructuringErrors, false);
      this.checkYieldAwaitInDefaultParams();
      if (this.awaitIdentPos > 0) {
        this.raise(this.awaitIdentPos, "Cannot use 'await' as identifier inside an async function");
      }
      this.yieldPos = oldYieldPos;
      this.awaitPos = oldAwaitPos;
      this.awaitIdentPos = oldAwaitIdentPos;
      return this.parseSubscriptAsyncArrow(startPos, startLoc, exprList, forInit);
    }
    this.checkExpressionErrors(refDestructuringErrors, true);
    this.yieldPos = oldYieldPos || this.yieldPos;
    this.awaitPos = oldAwaitPos || this.awaitPos;
    this.awaitIdentPos = oldAwaitIdentPos || this.awaitIdentPos;
    var node$1 = this.startNodeAt(startPos, startLoc);
    node$1.callee = base;
    node$1.arguments = exprList;
    if (optionalSupported) {
      node$1.optional = optional;
    }
    base = this.finishNode(node$1, "CallExpression");
  } else if (this.type === types$1.backQuote) {
    if (optional || optionalChained) {
      this.raise(this.start, "Optional chaining cannot appear in the tag of tagged template expressions");
    }
    var node$2 = this.startNodeAt(startPos, startLoc);
    node$2.tag = base;
    node$2.quasi = this.parseTemplate({ isTagged: true });
    base = this.finishNode(node$2, "TaggedTemplateExpression");
  }
  return base;
};
pp$5.parseExprAtom = function(refDestructuringErrors, forInit, forNew) {
  if (this.type === types$1.slash) {
    this.readRegexp();
  }
  var node, canBeArrow = this.potentialArrowAt === this.start;
  switch (this.type) {
    case types$1._super:
      if (!this.allowSuper) {
        this.raise(this.start, "'super' keyword outside a method");
      }
      node = this.startNode();
      this.next();
      if (this.type === types$1.parenL && !this.allowDirectSuper) {
        this.raise(node.start, "super() call outside constructor of a subclass");
      }
      if (this.type !== types$1.dot && this.type !== types$1.bracketL && this.type !== types$1.parenL) {
        this.unexpected();
      }
      return this.finishNode(node, "Super");
    case types$1._this:
      node = this.startNode();
      this.next();
      return this.finishNode(node, "ThisExpression");
    case types$1.name:
      var startPos = this.start, startLoc = this.startLoc, containsEsc = this.containsEsc;
      var id = this.parseIdent(false);
      if (this.options.ecmaVersion >= 8 && !containsEsc && id.name === "async" && !this.canInsertSemicolon() && this.eat(types$1._function)) {
        this.overrideContext(types.f_expr);
        return this.parseFunction(this.startNodeAt(startPos, startLoc), 0, false, true, forInit);
      }
      if (canBeArrow && !this.canInsertSemicolon()) {
        if (this.eat(types$1.arrow)) {
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], false, forInit);
        }
        if (this.options.ecmaVersion >= 8 && id.name === "async" && this.type === types$1.name && !containsEsc && (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc)) {
          id = this.parseIdent(false);
          if (this.canInsertSemicolon() || !this.eat(types$1.arrow)) {
            this.unexpected();
          }
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], true, forInit);
        }
      }
      return id;
    case types$1.regexp:
      var value2 = this.value;
      node = this.parseLiteral(value2.value);
      node.regex = { pattern: value2.pattern, flags: value2.flags };
      return node;
    case types$1.num:
    case types$1.string:
      return this.parseLiteral(this.value);
    case types$1._null:
    case types$1._true:
    case types$1._false:
      node = this.startNode();
      node.value = this.type === types$1._null ? null : this.type === types$1._true;
      node.raw = this.type.keyword;
      this.next();
      return this.finishNode(node, "Literal");
    case types$1.parenL:
      var start = this.start, expr = this.parseParenAndDistinguishExpression(canBeArrow, forInit);
      if (refDestructuringErrors) {
        if (refDestructuringErrors.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(expr)) {
          refDestructuringErrors.parenthesizedAssign = start;
        }
        if (refDestructuringErrors.parenthesizedBind < 0) {
          refDestructuringErrors.parenthesizedBind = start;
        }
      }
      return expr;
    case types$1.bracketL:
      node = this.startNode();
      this.next();
      node.elements = this.parseExprList(types$1.bracketR, true, true, refDestructuringErrors);
      return this.finishNode(node, "ArrayExpression");
    case types$1.braceL:
      this.overrideContext(types.b_expr);
      return this.parseObj(false, refDestructuringErrors);
    case types$1._function:
      node = this.startNode();
      this.next();
      return this.parseFunction(node, 0);
    case types$1._class:
      return this.parseClass(this.startNode(), false);
    case types$1._new:
      return this.parseNew();
    case types$1.backQuote:
      return this.parseTemplate();
    case types$1._import:
      if (this.options.ecmaVersion >= 11) {
        return this.parseExprImport(forNew);
      } else {
        return this.unexpected();
      }
    default:
      return this.parseExprAtomDefault();
  }
};
pp$5.parseExprAtomDefault = function() {
  this.unexpected();
};
pp$5.parseExprImport = function(forNew) {
  var node = this.startNode();
  if (this.containsEsc) {
    this.raiseRecoverable(this.start, "Escape sequence in keyword import");
  }
  this.next();
  if (this.type === types$1.parenL && !forNew) {
    return this.parseDynamicImport(node);
  } else if (this.type === types$1.dot) {
    var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
    meta.name = "import";
    node.meta = this.finishNode(meta, "Identifier");
    return this.parseImportMeta(node);
  } else {
    this.unexpected();
  }
};
pp$5.parseDynamicImport = function(node) {
  this.next();
  node.source = this.parseMaybeAssign();
  if (this.options.ecmaVersion >= 16) {
    if (!this.eat(types$1.parenR)) {
      this.expect(types$1.comma);
      if (!this.afterTrailingComma(types$1.parenR)) {
        node.options = this.parseMaybeAssign();
        if (!this.eat(types$1.parenR)) {
          this.expect(types$1.comma);
          if (!this.afterTrailingComma(types$1.parenR)) {
            this.unexpected();
          }
        }
      } else {
        node.options = null;
      }
    } else {
      node.options = null;
    }
  } else {
    if (!this.eat(types$1.parenR)) {
      var errorPos = this.start;
      if (this.eat(types$1.comma) && this.eat(types$1.parenR)) {
        this.raiseRecoverable(errorPos, "Trailing comma is not allowed in import()");
      } else {
        this.unexpected(errorPos);
      }
    }
  }
  return this.finishNode(node, "ImportExpression");
};
pp$5.parseImportMeta = function(node) {
  this.next();
  var containsEsc = this.containsEsc;
  node.property = this.parseIdent(true);
  if (node.property.name !== "meta") {
    this.raiseRecoverable(node.property.start, "The only valid meta property for import is 'import.meta'");
  }
  if (containsEsc) {
    this.raiseRecoverable(node.start, "'import.meta' must not contain escaped characters");
  }
  if (this.options.sourceType !== "module" && !this.options.allowImportExportEverywhere) {
    this.raiseRecoverable(node.start, "Cannot use 'import.meta' outside a module");
  }
  return this.finishNode(node, "MetaProperty");
};
pp$5.parseLiteral = function(value2) {
  var node = this.startNode();
  node.value = value2;
  node.raw = this.input.slice(this.start, this.end);
  if (node.raw.charCodeAt(node.raw.length - 1) === 110) {
    node.bigint = node.value != null ? node.value.toString() : node.raw.slice(0, -1).replace(/_/g, "");
  }
  this.next();
  return this.finishNode(node, "Literal");
};
pp$5.parseParenExpression = function() {
  this.expect(types$1.parenL);
  var val = this.parseExpression();
  this.expect(types$1.parenR);
  return val;
};
pp$5.shouldParseArrow = function(exprList) {
  return !this.canInsertSemicolon();
};
pp$5.parseParenAndDistinguishExpression = function(canBeArrow, forInit) {
  var startPos = this.start, startLoc = this.startLoc, val, allowTrailingComma = this.options.ecmaVersion >= 8;
  if (this.options.ecmaVersion >= 6) {
    this.next();
    var innerStartPos = this.start, innerStartLoc = this.startLoc;
    var exprList = [], first = true, lastIsComma = false;
    var refDestructuringErrors = new DestructuringErrors(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, spreadStart;
    this.yieldPos = 0;
    this.awaitPos = 0;
    while (this.type !== types$1.parenR) {
      first ? first = false : this.expect(types$1.comma);
      if (allowTrailingComma && this.afterTrailingComma(types$1.parenR, true)) {
        lastIsComma = true;
        break;
      } else if (this.type === types$1.ellipsis) {
        spreadStart = this.start;
        exprList.push(this.parseParenItem(this.parseRestBinding()));
        if (this.type === types$1.comma) {
          this.raiseRecoverable(
            this.start,
            "Comma is not permitted after the rest element"
          );
        }
        break;
      } else {
        exprList.push(this.parseMaybeAssign(false, refDestructuringErrors, this.parseParenItem));
      }
    }
    var innerEndPos = this.lastTokEnd, innerEndLoc = this.lastTokEndLoc;
    this.expect(types$1.parenR);
    if (canBeArrow && this.shouldParseArrow(exprList) && this.eat(types$1.arrow)) {
      this.checkPatternErrors(refDestructuringErrors, false);
      this.checkYieldAwaitInDefaultParams();
      this.yieldPos = oldYieldPos;
      this.awaitPos = oldAwaitPos;
      return this.parseParenArrowList(startPos, startLoc, exprList, forInit);
    }
    if (!exprList.length || lastIsComma) {
      this.unexpected(this.lastTokStart);
    }
    if (spreadStart) {
      this.unexpected(spreadStart);
    }
    this.checkExpressionErrors(refDestructuringErrors, true);
    this.yieldPos = oldYieldPos || this.yieldPos;
    this.awaitPos = oldAwaitPos || this.awaitPos;
    if (exprList.length > 1) {
      val = this.startNodeAt(innerStartPos, innerStartLoc);
      val.expressions = exprList;
      this.finishNodeAt(val, "SequenceExpression", innerEndPos, innerEndLoc);
    } else {
      val = exprList[0];
    }
  } else {
    val = this.parseParenExpression();
  }
  if (this.options.preserveParens) {
    var par = this.startNodeAt(startPos, startLoc);
    par.expression = val;
    return this.finishNode(par, "ParenthesizedExpression");
  } else {
    return val;
  }
};
pp$5.parseParenItem = function(item) {
  return item;
};
pp$5.parseParenArrowList = function(startPos, startLoc, exprList, forInit) {
  return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, false, forInit);
};
var empty = [];
pp$5.parseNew = function() {
  if (this.containsEsc) {
    this.raiseRecoverable(this.start, "Escape sequence in keyword new");
  }
  var node = this.startNode();
  this.next();
  if (this.options.ecmaVersion >= 6 && this.type === types$1.dot) {
    var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
    meta.name = "new";
    node.meta = this.finishNode(meta, "Identifier");
    this.next();
    var containsEsc = this.containsEsc;
    node.property = this.parseIdent(true);
    if (node.property.name !== "target") {
      this.raiseRecoverable(node.property.start, "The only valid meta property for new is 'new.target'");
    }
    if (containsEsc) {
      this.raiseRecoverable(node.start, "'new.target' must not contain escaped characters");
    }
    if (!this.allowNewDotTarget) {
      this.raiseRecoverable(node.start, "'new.target' can only be used in functions and class static block");
    }
    return this.finishNode(node, "MetaProperty");
  }
  var startPos = this.start, startLoc = this.startLoc;
  node.callee = this.parseSubscripts(this.parseExprAtom(null, false, true), startPos, startLoc, true, false);
  if (this.eat(types$1.parenL)) {
    node.arguments = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false);
  } else {
    node.arguments = empty;
  }
  return this.finishNode(node, "NewExpression");
};
pp$5.parseTemplateElement = function(ref2) {
  var isTagged = ref2.isTagged;
  var elem = this.startNode();
  if (this.type === types$1.invalidTemplate) {
    if (!isTagged) {
      this.raiseRecoverable(this.start, "Bad escape sequence in untagged template literal");
    }
    elem.value = {
      raw: this.value.replace(/\r\n?/g, "\n"),
      cooked: null
    };
  } else {
    elem.value = {
      raw: this.input.slice(this.start, this.end).replace(/\r\n?/g, "\n"),
      cooked: this.value
    };
  }
  this.next();
  elem.tail = this.type === types$1.backQuote;
  return this.finishNode(elem, "TemplateElement");
};
pp$5.parseTemplate = function(ref2) {
  if (ref2 === void 0) ref2 = {};
  var isTagged = ref2.isTagged;
  if (isTagged === void 0) isTagged = false;
  var node = this.startNode();
  this.next();
  node.expressions = [];
  var curElt = this.parseTemplateElement({ isTagged });
  node.quasis = [curElt];
  while (!curElt.tail) {
    if (this.type === types$1.eof) {
      this.raise(this.pos, "Unterminated template literal");
    }
    this.expect(types$1.dollarBraceL);
    node.expressions.push(this.parseExpression());
    this.expect(types$1.braceR);
    node.quasis.push(curElt = this.parseTemplateElement({ isTagged }));
  }
  this.next();
  return this.finishNode(node, "TemplateLiteral");
};
pp$5.isAsyncProp = function(prop) {
  return !prop.computed && prop.key.type === "Identifier" && prop.key.name === "async" && (this.type === types$1.name || this.type === types$1.num || this.type === types$1.string || this.type === types$1.bracketL || this.type.keyword || this.options.ecmaVersion >= 9 && this.type === types$1.star) && !lineBreak.test(this.input.slice(this.lastTokEnd, this.start));
};
pp$5.parseObj = function(isPattern, refDestructuringErrors) {
  var node = this.startNode(), first = true, propHash = {};
  node.properties = [];
  this.next();
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.options.ecmaVersion >= 5 && this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    var prop = this.parseProperty(isPattern, refDestructuringErrors);
    if (!isPattern) {
      this.checkPropClash(prop, propHash, refDestructuringErrors);
    }
    node.properties.push(prop);
  }
  return this.finishNode(node, isPattern ? "ObjectPattern" : "ObjectExpression");
};
pp$5.parseProperty = function(isPattern, refDestructuringErrors) {
  var prop = this.startNode(), isGenerator, isAsync, startPos, startLoc;
  if (this.options.ecmaVersion >= 9 && this.eat(types$1.ellipsis)) {
    if (isPattern) {
      prop.argument = this.parseIdent(false);
      if (this.type === types$1.comma) {
        this.raiseRecoverable(this.start, "Comma is not permitted after the rest element");
      }
      return this.finishNode(prop, "RestElement");
    }
    prop.argument = this.parseMaybeAssign(false, refDestructuringErrors);
    if (this.type === types$1.comma && refDestructuringErrors && refDestructuringErrors.trailingComma < 0) {
      refDestructuringErrors.trailingComma = this.start;
    }
    return this.finishNode(prop, "SpreadElement");
  }
  if (this.options.ecmaVersion >= 6) {
    prop.method = false;
    prop.shorthand = false;
    if (isPattern || refDestructuringErrors) {
      startPos = this.start;
      startLoc = this.startLoc;
    }
    if (!isPattern) {
      isGenerator = this.eat(types$1.star);
    }
  }
  var containsEsc = this.containsEsc;
  this.parsePropertyName(prop);
  if (!isPattern && !containsEsc && this.options.ecmaVersion >= 8 && !isGenerator && this.isAsyncProp(prop)) {
    isAsync = true;
    isGenerator = this.options.ecmaVersion >= 9 && this.eat(types$1.star);
    this.parsePropertyName(prop);
  } else {
    isAsync = false;
  }
  this.parsePropertyValue(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc);
  return this.finishNode(prop, "Property");
};
pp$5.parseGetterSetter = function(prop) {
  var kind = prop.key.name;
  this.parsePropertyName(prop);
  prop.value = this.parseMethod(false);
  prop.kind = kind;
  var paramCount = prop.kind === "get" ? 0 : 1;
  if (prop.value.params.length !== paramCount) {
    var start = prop.value.start;
    if (prop.kind === "get") {
      this.raiseRecoverable(start, "getter should have no params");
    } else {
      this.raiseRecoverable(start, "setter should have exactly one param");
    }
  } else {
    if (prop.kind === "set" && prop.value.params[0].type === "RestElement") {
      this.raiseRecoverable(prop.value.params[0].start, "Setter cannot use rest params");
    }
  }
};
pp$5.parsePropertyValue = function(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc) {
  if ((isGenerator || isAsync) && this.type === types$1.colon) {
    this.unexpected();
  }
  if (this.eat(types$1.colon)) {
    prop.value = isPattern ? this.parseMaybeDefault(this.start, this.startLoc) : this.parseMaybeAssign(false, refDestructuringErrors);
    prop.kind = "init";
  } else if (this.options.ecmaVersion >= 6 && this.type === types$1.parenL) {
    if (isPattern) {
      this.unexpected();
    }
    prop.method = true;
    prop.value = this.parseMethod(isGenerator, isAsync);
    prop.kind = "init";
  } else if (!isPattern && !containsEsc && this.options.ecmaVersion >= 5 && !prop.computed && prop.key.type === "Identifier" && (prop.key.name === "get" || prop.key.name === "set") && (this.type !== types$1.comma && this.type !== types$1.braceR && this.type !== types$1.eq)) {
    if (isGenerator || isAsync) {
      this.unexpected();
    }
    this.parseGetterSetter(prop);
  } else if (this.options.ecmaVersion >= 6 && !prop.computed && prop.key.type === "Identifier") {
    if (isGenerator || isAsync) {
      this.unexpected();
    }
    this.checkUnreserved(prop.key);
    if (prop.key.name === "await" && !this.awaitIdentPos) {
      this.awaitIdentPos = startPos;
    }
    if (isPattern) {
      prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
    } else if (this.type === types$1.eq && refDestructuringErrors) {
      if (refDestructuringErrors.shorthandAssign < 0) {
        refDestructuringErrors.shorthandAssign = this.start;
      }
      prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
    } else {
      prop.value = this.copyNode(prop.key);
    }
    prop.kind = "init";
    prop.shorthand = true;
  } else {
    this.unexpected();
  }
};
pp$5.parsePropertyName = function(prop) {
  if (this.options.ecmaVersion >= 6) {
    if (this.eat(types$1.bracketL)) {
      prop.computed = true;
      prop.key = this.parseMaybeAssign();
      this.expect(types$1.bracketR);
      return prop.key;
    } else {
      prop.computed = false;
    }
  }
  return prop.key = this.type === types$1.num || this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
};
pp$5.initFunction = function(node) {
  node.id = null;
  if (this.options.ecmaVersion >= 6) {
    node.generator = node.expression = false;
  }
  if (this.options.ecmaVersion >= 8) {
    node.async = false;
  }
};
pp$5.parseMethod = function(isGenerator, isAsync, allowDirectSuper) {
  var node = this.startNode(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
  this.initFunction(node);
  if (this.options.ecmaVersion >= 6) {
    node.generator = isGenerator;
  }
  if (this.options.ecmaVersion >= 8) {
    node.async = !!isAsync;
  }
  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  this.enterScope(functionFlags(isAsync, node.generator) | SCOPE_SUPER | (allowDirectSuper ? SCOPE_DIRECT_SUPER : 0));
  this.expect(types$1.parenL);
  node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
  this.checkYieldAwaitInDefaultParams();
  this.parseFunctionBody(node, false, true, false);
  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, "FunctionExpression");
};
pp$5.parseArrowExpression = function(node, params, isAsync, forInit) {
  var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
  this.enterScope(functionFlags(isAsync, false) | SCOPE_ARROW);
  this.initFunction(node);
  if (this.options.ecmaVersion >= 8) {
    node.async = !!isAsync;
  }
  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  node.params = this.toAssignableList(params, true);
  this.parseFunctionBody(node, true, false, forInit);
  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, "ArrowFunctionExpression");
};
pp$5.parseFunctionBody = function(node, isArrowFunction, isMethod, forInit) {
  var isExpression = isArrowFunction && this.type !== types$1.braceL;
  var oldStrict = this.strict, useStrict = false;
  if (isExpression) {
    node.body = this.parseMaybeAssign(forInit);
    node.expression = true;
    this.checkParams(node, false);
  } else {
    var nonSimple = this.options.ecmaVersion >= 7 && !this.isSimpleParamList(node.params);
    if (!oldStrict || nonSimple) {
      useStrict = this.strictDirective(this.end);
      if (useStrict && nonSimple) {
        this.raiseRecoverable(node.start, "Illegal 'use strict' directive in function with non-simple parameter list");
      }
    }
    var oldLabels = this.labels;
    this.labels = [];
    if (useStrict) {
      this.strict = true;
    }
    this.checkParams(node, !oldStrict && !useStrict && !isArrowFunction && !isMethod && this.isSimpleParamList(node.params));
    if (this.strict && node.id) {
      this.checkLValSimple(node.id, BIND_OUTSIDE);
    }
    node.body = this.parseBlock(false, void 0, useStrict && !oldStrict);
    node.expression = false;
    this.adaptDirectivePrologue(node.body.body);
    this.labels = oldLabels;
  }
  this.exitScope();
};
pp$5.isSimpleParamList = function(params) {
  for (var i2 = 0, list2 = params; i2 < list2.length; i2 += 1) {
    var param = list2[i2];
    if (param.type !== "Identifier") {
      return false;
    }
  }
  return true;
};
pp$5.checkParams = function(node, allowDuplicates) {
  var nameHash = /* @__PURE__ */ Object.create(null);
  for (var i2 = 0, list2 = node.params; i2 < list2.length; i2 += 1) {
    var param = list2[i2];
    this.checkLValInnerPattern(param, BIND_VAR, allowDuplicates ? null : nameHash);
  }
};
pp$5.parseExprList = function(close, allowTrailingComma, allowEmpty, refDestructuringErrors) {
  var elts = [], first = true;
  while (!this.eat(close)) {
    if (!first) {
      this.expect(types$1.comma);
      if (allowTrailingComma && this.afterTrailingComma(close)) {
        break;
      }
    } else {
      first = false;
    }
    var elt = void 0;
    if (allowEmpty && this.type === types$1.comma) {
      elt = null;
    } else if (this.type === types$1.ellipsis) {
      elt = this.parseSpread(refDestructuringErrors);
      if (refDestructuringErrors && this.type === types$1.comma && refDestructuringErrors.trailingComma < 0) {
        refDestructuringErrors.trailingComma = this.start;
      }
    } else {
      elt = this.parseMaybeAssign(false, refDestructuringErrors);
    }
    elts.push(elt);
  }
  return elts;
};
pp$5.checkUnreserved = function(ref2) {
  var start = ref2.start;
  var end = ref2.end;
  var name = ref2.name;
  if (this.inGenerator && name === "yield") {
    this.raiseRecoverable(start, "Cannot use 'yield' as identifier inside a generator");
  }
  if (this.inAsync && name === "await") {
    this.raiseRecoverable(start, "Cannot use 'await' as identifier inside an async function");
  }
  if (!(this.currentThisScope().flags & SCOPE_VAR) && name === "arguments") {
    this.raiseRecoverable(start, "Cannot use 'arguments' in class field initializer");
  }
  if (this.inClassStaticBlock && (name === "arguments" || name === "await")) {
    this.raise(start, "Cannot use " + name + " in class static initialization block");
  }
  if (this.keywords.test(name)) {
    this.raise(start, "Unexpected keyword '" + name + "'");
  }
  if (this.options.ecmaVersion < 6 && this.input.slice(start, end).indexOf("\\") !== -1) {
    return;
  }
  var re = this.strict ? this.reservedWordsStrict : this.reservedWords;
  if (re.test(name)) {
    if (!this.inAsync && name === "await") {
      this.raiseRecoverable(start, "Cannot use keyword 'await' outside an async function");
    }
    this.raiseRecoverable(start, "The keyword '" + name + "' is reserved");
  }
};
pp$5.parseIdent = function(liberal) {
  var node = this.parseIdentNode();
  this.next(!!liberal);
  this.finishNode(node, "Identifier");
  if (!liberal) {
    this.checkUnreserved(node);
    if (node.name === "await" && !this.awaitIdentPos) {
      this.awaitIdentPos = node.start;
    }
  }
  return node;
};
pp$5.parseIdentNode = function() {
  var node = this.startNode();
  if (this.type === types$1.name) {
    node.name = this.value;
  } else if (this.type.keyword) {
    node.name = this.type.keyword;
    if ((node.name === "class" || node.name === "function") && (this.lastTokEnd !== this.lastTokStart + 1 || this.input.charCodeAt(this.lastTokStart) !== 46)) {
      this.context.pop();
    }
    this.type = types$1.name;
  } else {
    this.unexpected();
  }
  return node;
};
pp$5.parsePrivateIdent = function() {
  var node = this.startNode();
  if (this.type === types$1.privateId) {
    node.name = this.value;
  } else {
    this.unexpected();
  }
  this.next();
  this.finishNode(node, "PrivateIdentifier");
  if (this.options.checkPrivateFields) {
    if (this.privateNameStack.length === 0) {
      this.raise(node.start, "Private field '#" + node.name + "' must be declared in an enclosing class");
    } else {
      this.privateNameStack[this.privateNameStack.length - 1].used.push(node);
    }
  }
  return node;
};
pp$5.parseYield = function(forInit) {
  if (!this.yieldPos) {
    this.yieldPos = this.start;
  }
  var node = this.startNode();
  this.next();
  if (this.type === types$1.semi || this.canInsertSemicolon() || this.type !== types$1.star && !this.type.startsExpr) {
    node.delegate = false;
    node.argument = null;
  } else {
    node.delegate = this.eat(types$1.star);
    node.argument = this.parseMaybeAssign(forInit);
  }
  return this.finishNode(node, "YieldExpression");
};
pp$5.parseAwait = function(forInit) {
  if (!this.awaitPos) {
    this.awaitPos = this.start;
  }
  var node = this.startNode();
  this.next();
  node.argument = this.parseMaybeUnary(null, true, false, forInit);
  return this.finishNode(node, "AwaitExpression");
};
var pp$4 = Parser.prototype;
pp$4.raise = function(pos, message) {
  var loc = getLineInfo(this.input, pos);
  message += " (" + loc.line + ":" + loc.column + ")";
  if (this.sourceFile) {
    message += " in " + this.sourceFile;
  }
  var err2 = new SyntaxError(message);
  err2.pos = pos;
  err2.loc = loc;
  err2.raisedAt = this.pos;
  throw err2;
};
pp$4.raiseRecoverable = pp$4.raise;
pp$4.curPosition = function() {
  if (this.options.locations) {
    return new Position(this.curLine, this.pos - this.lineStart);
  }
};
var pp$3 = Parser.prototype;
var Scope = function Scope2(flags) {
  this.flags = flags;
  this.var = [];
  this.lexical = [];
  this.functions = [];
};
pp$3.enterScope = function(flags) {
  this.scopeStack.push(new Scope(flags));
};
pp$3.exitScope = function() {
  this.scopeStack.pop();
};
pp$3.treatFunctionsAsVarInScope = function(scope2) {
  return scope2.flags & SCOPE_FUNCTION || !this.inModule && scope2.flags & SCOPE_TOP;
};
pp$3.declareName = function(name, bindingType, pos) {
  var redeclared = false;
  if (bindingType === BIND_LEXICAL) {
    var scope2 = this.currentScope();
    redeclared = scope2.lexical.indexOf(name) > -1 || scope2.functions.indexOf(name) > -1 || scope2.var.indexOf(name) > -1;
    scope2.lexical.push(name);
    if (this.inModule && scope2.flags & SCOPE_TOP) {
      delete this.undefinedExports[name];
    }
  } else if (bindingType === BIND_SIMPLE_CATCH) {
    var scope$1 = this.currentScope();
    scope$1.lexical.push(name);
  } else if (bindingType === BIND_FUNCTION) {
    var scope$2 = this.currentScope();
    if (this.treatFunctionsAsVar) {
      redeclared = scope$2.lexical.indexOf(name) > -1;
    } else {
      redeclared = scope$2.lexical.indexOf(name) > -1 || scope$2.var.indexOf(name) > -1;
    }
    scope$2.functions.push(name);
  } else {
    for (var i2 = this.scopeStack.length - 1; i2 >= 0; --i2) {
      var scope$3 = this.scopeStack[i2];
      if (scope$3.lexical.indexOf(name) > -1 && !(scope$3.flags & SCOPE_SIMPLE_CATCH && scope$3.lexical[0] === name) || !this.treatFunctionsAsVarInScope(scope$3) && scope$3.functions.indexOf(name) > -1) {
        redeclared = true;
        break;
      }
      scope$3.var.push(name);
      if (this.inModule && scope$3.flags & SCOPE_TOP) {
        delete this.undefinedExports[name];
      }
      if (scope$3.flags & SCOPE_VAR) {
        break;
      }
    }
  }
  if (redeclared) {
    this.raiseRecoverable(pos, "Identifier '" + name + "' has already been declared");
  }
};
pp$3.checkLocalExport = function(id) {
  if (this.scopeStack[0].lexical.indexOf(id.name) === -1 && this.scopeStack[0].var.indexOf(id.name) === -1) {
    this.undefinedExports[id.name] = id;
  }
};
pp$3.currentScope = function() {
  return this.scopeStack[this.scopeStack.length - 1];
};
pp$3.currentVarScope = function() {
  for (var i2 = this.scopeStack.length - 1; ; i2--) {
    var scope2 = this.scopeStack[i2];
    if (scope2.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK)) {
      return scope2;
    }
  }
};
pp$3.currentThisScope = function() {
  for (var i2 = this.scopeStack.length - 1; ; i2--) {
    var scope2 = this.scopeStack[i2];
    if (scope2.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK) && !(scope2.flags & SCOPE_ARROW)) {
      return scope2;
    }
  }
};
var Node = function Node2(parser, pos, loc) {
  this.type = "";
  this.start = pos;
  this.end = 0;
  if (parser.options.locations) {
    this.loc = new SourceLocation(parser, loc);
  }
  if (parser.options.directSourceFile) {
    this.sourceFile = parser.options.directSourceFile;
  }
  if (parser.options.ranges) {
    this.range = [pos, 0];
  }
};
var pp$2 = Parser.prototype;
pp$2.startNode = function() {
  return new Node(this, this.start, this.startLoc);
};
pp$2.startNodeAt = function(pos, loc) {
  return new Node(this, pos, loc);
};
function finishNodeAt(node, type, pos, loc) {
  node.type = type;
  node.end = pos;
  if (this.options.locations) {
    node.loc.end = loc;
  }
  if (this.options.ranges) {
    node.range[1] = pos;
  }
  return node;
}
pp$2.finishNode = function(node, type) {
  return finishNodeAt.call(this, node, type, this.lastTokEnd, this.lastTokEndLoc);
};
pp$2.finishNodeAt = function(node, type, pos, loc) {
  return finishNodeAt.call(this, node, type, pos, loc);
};
pp$2.copyNode = function(node) {
  var newNode = new Node(this, node.start, this.startLoc);
  for (var prop in node) {
    newNode[prop] = node[prop];
  }
  return newNode;
};
var scriptValuesAddedInUnicode = "Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sunu Sunuwar Todhri Todr Tulu_Tigalari Tutg Unknown Zzzz";
var ecma9BinaryProperties = "ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS";
var ecma10BinaryProperties = ecma9BinaryProperties + " Extended_Pictographic";
var ecma11BinaryProperties = ecma10BinaryProperties;
var ecma12BinaryProperties = ecma11BinaryProperties + " EBase EComp EMod EPres ExtPict";
var ecma13BinaryProperties = ecma12BinaryProperties;
var ecma14BinaryProperties = ecma13BinaryProperties;
var unicodeBinaryProperties = {
  9: ecma9BinaryProperties,
  10: ecma10BinaryProperties,
  11: ecma11BinaryProperties,
  12: ecma12BinaryProperties,
  13: ecma13BinaryProperties,
  14: ecma14BinaryProperties
};
var ecma14BinaryPropertiesOfStrings = "Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji";
var unicodeBinaryPropertiesOfStrings = {
  9: "",
  10: "",
  11: "",
  12: "",
  13: "",
  14: ecma14BinaryPropertiesOfStrings
};
var unicodeGeneralCategoryValues = "Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu";
var ecma9ScriptValues = "Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb";
var ecma10ScriptValues = ecma9ScriptValues + " Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd";
var ecma11ScriptValues = ecma10ScriptValues + " Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho";
var ecma12ScriptValues = ecma11ScriptValues + " Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi";
var ecma13ScriptValues = ecma12ScriptValues + " Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith";
var ecma14ScriptValues = ecma13ScriptValues + " " + scriptValuesAddedInUnicode;
var unicodeScriptValues = {
  9: ecma9ScriptValues,
  10: ecma10ScriptValues,
  11: ecma11ScriptValues,
  12: ecma12ScriptValues,
  13: ecma13ScriptValues,
  14: ecma14ScriptValues
};
var data = {};
function buildUnicodeData(ecmaVersion2) {
  var d = data[ecmaVersion2] = {
    binary: wordsRegexp(unicodeBinaryProperties[ecmaVersion2] + " " + unicodeGeneralCategoryValues),
    binaryOfStrings: wordsRegexp(unicodeBinaryPropertiesOfStrings[ecmaVersion2]),
    nonBinary: {
      General_Category: wordsRegexp(unicodeGeneralCategoryValues),
      Script: wordsRegexp(unicodeScriptValues[ecmaVersion2])
    }
  };
  d.nonBinary.Script_Extensions = d.nonBinary.Script;
  d.nonBinary.gc = d.nonBinary.General_Category;
  d.nonBinary.sc = d.nonBinary.Script;
  d.nonBinary.scx = d.nonBinary.Script_Extensions;
}
for (i = 0, list = [9, 10, 11, 12, 13, 14]; i < list.length; i += 1) {
  ecmaVersion = list[i];
  buildUnicodeData(ecmaVersion);
}
var ecmaVersion;
var i;
var list;
var pp$1 = Parser.prototype;
var BranchID = function BranchID2(parent, base) {
  this.parent = parent;
  this.base = base || this;
};
BranchID.prototype.separatedFrom = function separatedFrom(alt) {
  for (var self = this; self; self = self.parent) {
    for (var other = alt; other; other = other.parent) {
      if (self.base === other.base && self !== other) {
        return true;
      }
    }
  }
  return false;
};
BranchID.prototype.sibling = function sibling() {
  return new BranchID(this.parent, this.base);
};
var RegExpValidationState = function RegExpValidationState2(parser) {
  this.parser = parser;
  this.validFlags = "gim" + (parser.options.ecmaVersion >= 6 ? "uy" : "") + (parser.options.ecmaVersion >= 9 ? "s" : "") + (parser.options.ecmaVersion >= 13 ? "d" : "") + (parser.options.ecmaVersion >= 15 ? "v" : "");
  this.unicodeProperties = data[parser.options.ecmaVersion >= 14 ? 14 : parser.options.ecmaVersion];
  this.source = "";
  this.flags = "";
  this.start = 0;
  this.switchU = false;
  this.switchV = false;
  this.switchN = false;
  this.pos = 0;
  this.lastIntValue = 0;
  this.lastStringValue = "";
  this.lastAssertionIsQuantifiable = false;
  this.numCapturingParens = 0;
  this.maxBackReference = 0;
  this.groupNames = /* @__PURE__ */ Object.create(null);
  this.backReferenceNames = [];
  this.branchID = null;
};
RegExpValidationState.prototype.reset = function reset(start, pattern, flags) {
  var unicodeSets = flags.indexOf("v") !== -1;
  var unicode = flags.indexOf("u") !== -1;
  this.start = start | 0;
  this.source = pattern + "";
  this.flags = flags;
  if (unicodeSets && this.parser.options.ecmaVersion >= 15) {
    this.switchU = true;
    this.switchV = true;
    this.switchN = true;
  } else {
    this.switchU = unicode && this.parser.options.ecmaVersion >= 6;
    this.switchV = false;
    this.switchN = unicode && this.parser.options.ecmaVersion >= 9;
  }
};
RegExpValidationState.prototype.raise = function raise(message) {
  this.parser.raiseRecoverable(this.start, "Invalid regular expression: /" + this.source + "/: " + message);
};
RegExpValidationState.prototype.at = function at(i2, forceU) {
  if (forceU === void 0) forceU = false;
  var s = this.source;
  var l = s.length;
  if (i2 >= l) {
    return -1;
  }
  var c = s.charCodeAt(i2);
  if (!(forceU || this.switchU) || c <= 55295 || c >= 57344 || i2 + 1 >= l) {
    return c;
  }
  var next = s.charCodeAt(i2 + 1);
  return next >= 56320 && next <= 57343 ? (c << 10) + next - 56613888 : c;
};
RegExpValidationState.prototype.nextIndex = function nextIndex(i2, forceU) {
  if (forceU === void 0) forceU = false;
  var s = this.source;
  var l = s.length;
  if (i2 >= l) {
    return l;
  }
  var c = s.charCodeAt(i2), next;
  if (!(forceU || this.switchU) || c <= 55295 || c >= 57344 || i2 + 1 >= l || (next = s.charCodeAt(i2 + 1)) < 56320 || next > 57343) {
    return i2 + 1;
  }
  return i2 + 2;
};
RegExpValidationState.prototype.current = function current(forceU) {
  if (forceU === void 0) forceU = false;
  return this.at(this.pos, forceU);
};
RegExpValidationState.prototype.lookahead = function lookahead(forceU) {
  if (forceU === void 0) forceU = false;
  return this.at(this.nextIndex(this.pos, forceU), forceU);
};
RegExpValidationState.prototype.advance = function advance(forceU) {
  if (forceU === void 0) forceU = false;
  this.pos = this.nextIndex(this.pos, forceU);
};
RegExpValidationState.prototype.eat = function eat(ch, forceU) {
  if (forceU === void 0) forceU = false;
  if (this.current(forceU) === ch) {
    this.advance(forceU);
    return true;
  }
  return false;
};
RegExpValidationState.prototype.eatChars = function eatChars(chs, forceU) {
  if (forceU === void 0) forceU = false;
  var pos = this.pos;
  for (var i2 = 0, list2 = chs; i2 < list2.length; i2 += 1) {
    var ch = list2[i2];
    var current2 = this.at(pos, forceU);
    if (current2 === -1 || current2 !== ch) {
      return false;
    }
    pos = this.nextIndex(pos, forceU);
  }
  this.pos = pos;
  return true;
};
pp$1.validateRegExpFlags = function(state) {
  var validFlags = state.validFlags;
  var flags = state.flags;
  var u = false;
  var v = false;
  for (var i2 = 0; i2 < flags.length; i2++) {
    var flag = flags.charAt(i2);
    if (validFlags.indexOf(flag) === -1) {
      this.raise(state.start, "Invalid regular expression flag");
    }
    if (flags.indexOf(flag, i2 + 1) > -1) {
      this.raise(state.start, "Duplicate regular expression flag");
    }
    if (flag === "u") {
      u = true;
    }
    if (flag === "v") {
      v = true;
    }
  }
  if (this.options.ecmaVersion >= 15 && u && v) {
    this.raise(state.start, "Invalid regular expression flag");
  }
};
function hasProp(obj) {
  for (var _ in obj) {
    return true;
  }
  return false;
}
pp$1.validateRegExpPattern = function(state) {
  this.regexp_pattern(state);
  if (!state.switchN && this.options.ecmaVersion >= 9 && hasProp(state.groupNames)) {
    state.switchN = true;
    this.regexp_pattern(state);
  }
};
pp$1.regexp_pattern = function(state) {
  state.pos = 0;
  state.lastIntValue = 0;
  state.lastStringValue = "";
  state.lastAssertionIsQuantifiable = false;
  state.numCapturingParens = 0;
  state.maxBackReference = 0;
  state.groupNames = /* @__PURE__ */ Object.create(null);
  state.backReferenceNames.length = 0;
  state.branchID = null;
  this.regexp_disjunction(state);
  if (state.pos !== state.source.length) {
    if (state.eat(
      41
      /* ) */
    )) {
      state.raise("Unmatched ')'");
    }
    if (state.eat(
      93
      /* ] */
    ) || state.eat(
      125
      /* } */
    )) {
      state.raise("Lone quantifier brackets");
    }
  }
  if (state.maxBackReference > state.numCapturingParens) {
    state.raise("Invalid escape");
  }
  for (var i2 = 0, list2 = state.backReferenceNames; i2 < list2.length; i2 += 1) {
    var name = list2[i2];
    if (!state.groupNames[name]) {
      state.raise("Invalid named capture referenced");
    }
  }
};
pp$1.regexp_disjunction = function(state) {
  var trackDisjunction = this.options.ecmaVersion >= 16;
  if (trackDisjunction) {
    state.branchID = new BranchID(state.branchID, null);
  }
  this.regexp_alternative(state);
  while (state.eat(
    124
    /* | */
  )) {
    if (trackDisjunction) {
      state.branchID = state.branchID.sibling();
    }
    this.regexp_alternative(state);
  }
  if (trackDisjunction) {
    state.branchID = state.branchID.parent;
  }
  if (this.regexp_eatQuantifier(state, true)) {
    state.raise("Nothing to repeat");
  }
  if (state.eat(
    123
    /* { */
  )) {
    state.raise("Lone quantifier brackets");
  }
};
pp$1.regexp_alternative = function(state) {
  while (state.pos < state.source.length && this.regexp_eatTerm(state)) {
  }
};
pp$1.regexp_eatTerm = function(state) {
  if (this.regexp_eatAssertion(state)) {
    if (state.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(state)) {
      if (state.switchU) {
        state.raise("Invalid quantifier");
      }
    }
    return true;
  }
  if (state.switchU ? this.regexp_eatAtom(state) : this.regexp_eatExtendedAtom(state)) {
    this.regexp_eatQuantifier(state);
    return true;
  }
  return false;
};
pp$1.regexp_eatAssertion = function(state) {
  var start = state.pos;
  state.lastAssertionIsQuantifiable = false;
  if (state.eat(
    94
    /* ^ */
  ) || state.eat(
    36
    /* $ */
  )) {
    return true;
  }
  if (state.eat(
    92
    /* \ */
  )) {
    if (state.eat(
      66
      /* B */
    ) || state.eat(
      98
      /* b */
    )) {
      return true;
    }
    state.pos = start;
  }
  if (state.eat(
    40
    /* ( */
  ) && state.eat(
    63
    /* ? */
  )) {
    var lookbehind = false;
    if (this.options.ecmaVersion >= 9) {
      lookbehind = state.eat(
        60
        /* < */
      );
    }
    if (state.eat(
      61
      /* = */
    ) || state.eat(
      33
      /* ! */
    )) {
      this.regexp_disjunction(state);
      if (!state.eat(
        41
        /* ) */
      )) {
        state.raise("Unterminated group");
      }
      state.lastAssertionIsQuantifiable = !lookbehind;
      return true;
    }
  }
  state.pos = start;
  return false;
};
pp$1.regexp_eatQuantifier = function(state, noError) {
  if (noError === void 0) noError = false;
  if (this.regexp_eatQuantifierPrefix(state, noError)) {
    state.eat(
      63
      /* ? */
    );
    return true;
  }
  return false;
};
pp$1.regexp_eatQuantifierPrefix = function(state, noError) {
  return state.eat(
    42
    /* * */
  ) || state.eat(
    43
    /* + */
  ) || state.eat(
    63
    /* ? */
  ) || this.regexp_eatBracedQuantifier(state, noError);
};
pp$1.regexp_eatBracedQuantifier = function(state, noError) {
  var start = state.pos;
  if (state.eat(
    123
    /* { */
  )) {
    var min2 = 0, max2 = -1;
    if (this.regexp_eatDecimalDigits(state)) {
      min2 = state.lastIntValue;
      if (state.eat(
        44
        /* , */
      ) && this.regexp_eatDecimalDigits(state)) {
        max2 = state.lastIntValue;
      }
      if (state.eat(
        125
        /* } */
      )) {
        if (max2 !== -1 && max2 < min2 && !noError) {
          state.raise("numbers out of order in {} quantifier");
        }
        return true;
      }
    }
    if (state.switchU && !noError) {
      state.raise("Incomplete quantifier");
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatAtom = function(state) {
  return this.regexp_eatPatternCharacters(state) || state.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(state) || this.regexp_eatCharacterClass(state) || this.regexp_eatUncapturingGroup(state) || this.regexp_eatCapturingGroup(state);
};
pp$1.regexp_eatReverseSolidusAtomEscape = function(state) {
  var start = state.pos;
  if (state.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatAtomEscape(state)) {
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatUncapturingGroup = function(state) {
  var start = state.pos;
  if (state.eat(
    40
    /* ( */
  )) {
    if (state.eat(
      63
      /* ? */
    )) {
      if (this.options.ecmaVersion >= 16) {
        var addModifiers = this.regexp_eatModifiers(state);
        var hasHyphen = state.eat(
          45
          /* - */
        );
        if (addModifiers || hasHyphen) {
          for (var i2 = 0; i2 < addModifiers.length; i2++) {
            var modifier = addModifiers.charAt(i2);
            if (addModifiers.indexOf(modifier, i2 + 1) > -1) {
              state.raise("Duplicate regular expression modifiers");
            }
          }
          if (hasHyphen) {
            var removeModifiers = this.regexp_eatModifiers(state);
            if (!addModifiers && !removeModifiers && state.current() === 58) {
              state.raise("Invalid regular expression modifiers");
            }
            for (var i$1 = 0; i$1 < removeModifiers.length; i$1++) {
              var modifier$1 = removeModifiers.charAt(i$1);
              if (removeModifiers.indexOf(modifier$1, i$1 + 1) > -1 || addModifiers.indexOf(modifier$1) > -1) {
                state.raise("Duplicate regular expression modifiers");
              }
            }
          }
        }
      }
      if (state.eat(
        58
        /* : */
      )) {
        this.regexp_disjunction(state);
        if (state.eat(
          41
          /* ) */
        )) {
          return true;
        }
        state.raise("Unterminated group");
      }
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatCapturingGroup = function(state) {
  if (state.eat(
    40
    /* ( */
  )) {
    if (this.options.ecmaVersion >= 9) {
      this.regexp_groupSpecifier(state);
    } else if (state.current() === 63) {
      state.raise("Invalid group");
    }
    this.regexp_disjunction(state);
    if (state.eat(
      41
      /* ) */
    )) {
      state.numCapturingParens += 1;
      return true;
    }
    state.raise("Unterminated group");
  }
  return false;
};
pp$1.regexp_eatModifiers = function(state) {
  var modifiers = "";
  var ch = 0;
  while ((ch = state.current()) !== -1 && isRegularExpressionModifier(ch)) {
    modifiers += codePointToString(ch);
    state.advance();
  }
  return modifiers;
};
function isRegularExpressionModifier(ch) {
  return ch === 105 || ch === 109 || ch === 115;
}
pp$1.regexp_eatExtendedAtom = function(state) {
  return state.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(state) || this.regexp_eatCharacterClass(state) || this.regexp_eatUncapturingGroup(state) || this.regexp_eatCapturingGroup(state) || this.regexp_eatInvalidBracedQuantifier(state) || this.regexp_eatExtendedPatternCharacter(state);
};
pp$1.regexp_eatInvalidBracedQuantifier = function(state) {
  if (this.regexp_eatBracedQuantifier(state, true)) {
    state.raise("Nothing to repeat");
  }
  return false;
};
pp$1.regexp_eatSyntaxCharacter = function(state) {
  var ch = state.current();
  if (isSyntaxCharacter(ch)) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
function isSyntaxCharacter(ch) {
  return ch === 36 || ch >= 40 && ch <= 43 || ch === 46 || ch === 63 || ch >= 91 && ch <= 94 || ch >= 123 && ch <= 125;
}
pp$1.regexp_eatPatternCharacters = function(state) {
  var start = state.pos;
  var ch = 0;
  while ((ch = state.current()) !== -1 && !isSyntaxCharacter(ch)) {
    state.advance();
  }
  return state.pos !== start;
};
pp$1.regexp_eatExtendedPatternCharacter = function(state) {
  var ch = state.current();
  if (ch !== -1 && ch !== 36 && !(ch >= 40 && ch <= 43) && ch !== 46 && ch !== 63 && ch !== 91 && ch !== 94 && ch !== 124) {
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_groupSpecifier = function(state) {
  if (state.eat(
    63
    /* ? */
  )) {
    if (!this.regexp_eatGroupName(state)) {
      state.raise("Invalid group");
    }
    var trackDisjunction = this.options.ecmaVersion >= 16;
    var known = state.groupNames[state.lastStringValue];
    if (known) {
      if (trackDisjunction) {
        for (var i2 = 0, list2 = known; i2 < list2.length; i2 += 1) {
          var altID = list2[i2];
          if (!altID.separatedFrom(state.branchID)) {
            state.raise("Duplicate capture group name");
          }
        }
      } else {
        state.raise("Duplicate capture group name");
      }
    }
    if (trackDisjunction) {
      (known || (state.groupNames[state.lastStringValue] = [])).push(state.branchID);
    } else {
      state.groupNames[state.lastStringValue] = true;
    }
  }
};
pp$1.regexp_eatGroupName = function(state) {
  state.lastStringValue = "";
  if (state.eat(
    60
    /* < */
  )) {
    if (this.regexp_eatRegExpIdentifierName(state) && state.eat(
      62
      /* > */
    )) {
      return true;
    }
    state.raise("Invalid capture group name");
  }
  return false;
};
pp$1.regexp_eatRegExpIdentifierName = function(state) {
  state.lastStringValue = "";
  if (this.regexp_eatRegExpIdentifierStart(state)) {
    state.lastStringValue += codePointToString(state.lastIntValue);
    while (this.regexp_eatRegExpIdentifierPart(state)) {
      state.lastStringValue += codePointToString(state.lastIntValue);
    }
    return true;
  }
  return false;
};
pp$1.regexp_eatRegExpIdentifierStart = function(state) {
  var start = state.pos;
  var forceU = this.options.ecmaVersion >= 11;
  var ch = state.current(forceU);
  state.advance(forceU);
  if (ch === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
    ch = state.lastIntValue;
  }
  if (isRegExpIdentifierStart(ch)) {
    state.lastIntValue = ch;
    return true;
  }
  state.pos = start;
  return false;
};
function isRegExpIdentifierStart(ch) {
  return isIdentifierStart(ch, true) || ch === 36 || ch === 95;
}
pp$1.regexp_eatRegExpIdentifierPart = function(state) {
  var start = state.pos;
  var forceU = this.options.ecmaVersion >= 11;
  var ch = state.current(forceU);
  state.advance(forceU);
  if (ch === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
    ch = state.lastIntValue;
  }
  if (isRegExpIdentifierPart(ch)) {
    state.lastIntValue = ch;
    return true;
  }
  state.pos = start;
  return false;
};
function isRegExpIdentifierPart(ch) {
  return isIdentifierChar(ch, true) || ch === 36 || ch === 95 || ch === 8204 || ch === 8205;
}
pp$1.regexp_eatAtomEscape = function(state) {
  if (this.regexp_eatBackReference(state) || this.regexp_eatCharacterClassEscape(state) || this.regexp_eatCharacterEscape(state) || state.switchN && this.regexp_eatKGroupName(state)) {
    return true;
  }
  if (state.switchU) {
    if (state.current() === 99) {
      state.raise("Invalid unicode escape");
    }
    state.raise("Invalid escape");
  }
  return false;
};
pp$1.regexp_eatBackReference = function(state) {
  var start = state.pos;
  if (this.regexp_eatDecimalEscape(state)) {
    var n = state.lastIntValue;
    if (state.switchU) {
      if (n > state.maxBackReference) {
        state.maxBackReference = n;
      }
      return true;
    }
    if (n <= state.numCapturingParens) {
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatKGroupName = function(state) {
  if (state.eat(
    107
    /* k */
  )) {
    if (this.regexp_eatGroupName(state)) {
      state.backReferenceNames.push(state.lastStringValue);
      return true;
    }
    state.raise("Invalid named reference");
  }
  return false;
};
pp$1.regexp_eatCharacterEscape = function(state) {
  return this.regexp_eatControlEscape(state) || this.regexp_eatCControlLetter(state) || this.regexp_eatZero(state) || this.regexp_eatHexEscapeSequence(state) || this.regexp_eatRegExpUnicodeEscapeSequence(state, false) || !state.switchU && this.regexp_eatLegacyOctalEscapeSequence(state) || this.regexp_eatIdentityEscape(state);
};
pp$1.regexp_eatCControlLetter = function(state) {
  var start = state.pos;
  if (state.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatControlLetter(state)) {
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatZero = function(state) {
  if (state.current() === 48 && !isDecimalDigit(state.lookahead())) {
    state.lastIntValue = 0;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatControlEscape = function(state) {
  var ch = state.current();
  if (ch === 116) {
    state.lastIntValue = 9;
    state.advance();
    return true;
  }
  if (ch === 110) {
    state.lastIntValue = 10;
    state.advance();
    return true;
  }
  if (ch === 118) {
    state.lastIntValue = 11;
    state.advance();
    return true;
  }
  if (ch === 102) {
    state.lastIntValue = 12;
    state.advance();
    return true;
  }
  if (ch === 114) {
    state.lastIntValue = 13;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatControlLetter = function(state) {
  var ch = state.current();
  if (isControlLetter(ch)) {
    state.lastIntValue = ch % 32;
    state.advance();
    return true;
  }
  return false;
};
function isControlLetter(ch) {
  return ch >= 65 && ch <= 90 || ch >= 97 && ch <= 122;
}
pp$1.regexp_eatRegExpUnicodeEscapeSequence = function(state, forceU) {
  if (forceU === void 0) forceU = false;
  var start = state.pos;
  var switchU = forceU || state.switchU;
  if (state.eat(
    117
    /* u */
  )) {
    if (this.regexp_eatFixedHexDigits(state, 4)) {
      var lead = state.lastIntValue;
      if (switchU && lead >= 55296 && lead <= 56319) {
        var leadSurrogateEnd = state.pos;
        if (state.eat(
          92
          /* \ */
        ) && state.eat(
          117
          /* u */
        ) && this.regexp_eatFixedHexDigits(state, 4)) {
          var trail = state.lastIntValue;
          if (trail >= 56320 && trail <= 57343) {
            state.lastIntValue = (lead - 55296) * 1024 + (trail - 56320) + 65536;
            return true;
          }
        }
        state.pos = leadSurrogateEnd;
        state.lastIntValue = lead;
      }
      return true;
    }
    if (switchU && state.eat(
      123
      /* { */
    ) && this.regexp_eatHexDigits(state) && state.eat(
      125
      /* } */
    ) && isValidUnicode(state.lastIntValue)) {
      return true;
    }
    if (switchU) {
      state.raise("Invalid unicode escape");
    }
    state.pos = start;
  }
  return false;
};
function isValidUnicode(ch) {
  return ch >= 0 && ch <= 1114111;
}
pp$1.regexp_eatIdentityEscape = function(state) {
  if (state.switchU) {
    if (this.regexp_eatSyntaxCharacter(state)) {
      return true;
    }
    if (state.eat(
      47
      /* / */
    )) {
      state.lastIntValue = 47;
      return true;
    }
    return false;
  }
  var ch = state.current();
  if (ch !== 99 && (!state.switchN || ch !== 107)) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatDecimalEscape = function(state) {
  state.lastIntValue = 0;
  var ch = state.current();
  if (ch >= 49 && ch <= 57) {
    do {
      state.lastIntValue = 10 * state.lastIntValue + (ch - 48);
      state.advance();
    } while ((ch = state.current()) >= 48 && ch <= 57);
    return true;
  }
  return false;
};
var CharSetNone = 0;
var CharSetOk = 1;
var CharSetString = 2;
pp$1.regexp_eatCharacterClassEscape = function(state) {
  var ch = state.current();
  if (isCharacterClassEscape(ch)) {
    state.lastIntValue = -1;
    state.advance();
    return CharSetOk;
  }
  var negate = false;
  if (state.switchU && this.options.ecmaVersion >= 9 && ((negate = ch === 80) || ch === 112)) {
    state.lastIntValue = -1;
    state.advance();
    var result;
    if (state.eat(
      123
      /* { */
    ) && (result = this.regexp_eatUnicodePropertyValueExpression(state)) && state.eat(
      125
      /* } */
    )) {
      if (negate && result === CharSetString) {
        state.raise("Invalid property name");
      }
      return result;
    }
    state.raise("Invalid property name");
  }
  return CharSetNone;
};
function isCharacterClassEscape(ch) {
  return ch === 100 || ch === 68 || ch === 115 || ch === 83 || ch === 119 || ch === 87;
}
pp$1.regexp_eatUnicodePropertyValueExpression = function(state) {
  var start = state.pos;
  if (this.regexp_eatUnicodePropertyName(state) && state.eat(
    61
    /* = */
  )) {
    var name = state.lastStringValue;
    if (this.regexp_eatUnicodePropertyValue(state)) {
      var value2 = state.lastStringValue;
      this.regexp_validateUnicodePropertyNameAndValue(state, name, value2);
      return CharSetOk;
    }
  }
  state.pos = start;
  if (this.regexp_eatLoneUnicodePropertyNameOrValue(state)) {
    var nameOrValue = state.lastStringValue;
    return this.regexp_validateUnicodePropertyNameOrValue(state, nameOrValue);
  }
  return CharSetNone;
};
pp$1.regexp_validateUnicodePropertyNameAndValue = function(state, name, value2) {
  if (!hasOwn(state.unicodeProperties.nonBinary, name)) {
    state.raise("Invalid property name");
  }
  if (!state.unicodeProperties.nonBinary[name].test(value2)) {
    state.raise("Invalid property value");
  }
};
pp$1.regexp_validateUnicodePropertyNameOrValue = function(state, nameOrValue) {
  if (state.unicodeProperties.binary.test(nameOrValue)) {
    return CharSetOk;
  }
  if (state.switchV && state.unicodeProperties.binaryOfStrings.test(nameOrValue)) {
    return CharSetString;
  }
  state.raise("Invalid property name");
};
pp$1.regexp_eatUnicodePropertyName = function(state) {
  var ch = 0;
  state.lastStringValue = "";
  while (isUnicodePropertyNameCharacter(ch = state.current())) {
    state.lastStringValue += codePointToString(ch);
    state.advance();
  }
  return state.lastStringValue !== "";
};
function isUnicodePropertyNameCharacter(ch) {
  return isControlLetter(ch) || ch === 95;
}
pp$1.regexp_eatUnicodePropertyValue = function(state) {
  var ch = 0;
  state.lastStringValue = "";
  while (isUnicodePropertyValueCharacter(ch = state.current())) {
    state.lastStringValue += codePointToString(ch);
    state.advance();
  }
  return state.lastStringValue !== "";
};
function isUnicodePropertyValueCharacter(ch) {
  return isUnicodePropertyNameCharacter(ch) || isDecimalDigit(ch);
}
pp$1.regexp_eatLoneUnicodePropertyNameOrValue = function(state) {
  return this.regexp_eatUnicodePropertyValue(state);
};
pp$1.regexp_eatCharacterClass = function(state) {
  if (state.eat(
    91
    /* [ */
  )) {
    var negate = state.eat(
      94
      /* ^ */
    );
    var result = this.regexp_classContents(state);
    if (!state.eat(
      93
      /* ] */
    )) {
      state.raise("Unterminated character class");
    }
    if (negate && result === CharSetString) {
      state.raise("Negated character class may contain strings");
    }
    return true;
  }
  return false;
};
pp$1.regexp_classContents = function(state) {
  if (state.current() === 93) {
    return CharSetOk;
  }
  if (state.switchV) {
    return this.regexp_classSetExpression(state);
  }
  this.regexp_nonEmptyClassRanges(state);
  return CharSetOk;
};
pp$1.regexp_nonEmptyClassRanges = function(state) {
  while (this.regexp_eatClassAtom(state)) {
    var left = state.lastIntValue;
    if (state.eat(
      45
      /* - */
    ) && this.regexp_eatClassAtom(state)) {
      var right = state.lastIntValue;
      if (state.switchU && (left === -1 || right === -1)) {
        state.raise("Invalid character class");
      }
      if (left !== -1 && right !== -1 && left > right) {
        state.raise("Range out of order in character class");
      }
    }
  }
};
pp$1.regexp_eatClassAtom = function(state) {
  var start = state.pos;
  if (state.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatClassEscape(state)) {
      return true;
    }
    if (state.switchU) {
      var ch$1 = state.current();
      if (ch$1 === 99 || isOctalDigit(ch$1)) {
        state.raise("Invalid class escape");
      }
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  var ch = state.current();
  if (ch !== 93) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatClassEscape = function(state) {
  var start = state.pos;
  if (state.eat(
    98
    /* b */
  )) {
    state.lastIntValue = 8;
    return true;
  }
  if (state.switchU && state.eat(
    45
    /* - */
  )) {
    state.lastIntValue = 45;
    return true;
  }
  if (!state.switchU && state.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatClassControlLetter(state)) {
      return true;
    }
    state.pos = start;
  }
  return this.regexp_eatCharacterClassEscape(state) || this.regexp_eatCharacterEscape(state);
};
pp$1.regexp_classSetExpression = function(state) {
  var result = CharSetOk, subResult;
  if (this.regexp_eatClassSetRange(state)) ;
  else if (subResult = this.regexp_eatClassSetOperand(state)) {
    if (subResult === CharSetString) {
      result = CharSetString;
    }
    var start = state.pos;
    while (state.eatChars(
      [38, 38]
      /* && */
    )) {
      if (state.current() !== 38 && (subResult = this.regexp_eatClassSetOperand(state))) {
        if (subResult !== CharSetString) {
          result = CharSetOk;
        }
        continue;
      }
      state.raise("Invalid character in character class");
    }
    if (start !== state.pos) {
      return result;
    }
    while (state.eatChars(
      [45, 45]
      /* -- */
    )) {
      if (this.regexp_eatClassSetOperand(state)) {
        continue;
      }
      state.raise("Invalid character in character class");
    }
    if (start !== state.pos) {
      return result;
    }
  } else {
    state.raise("Invalid character in character class");
  }
  for (; ; ) {
    if (this.regexp_eatClassSetRange(state)) {
      continue;
    }
    subResult = this.regexp_eatClassSetOperand(state);
    if (!subResult) {
      return result;
    }
    if (subResult === CharSetString) {
      result = CharSetString;
    }
  }
};
pp$1.regexp_eatClassSetRange = function(state) {
  var start = state.pos;
  if (this.regexp_eatClassSetCharacter(state)) {
    var left = state.lastIntValue;
    if (state.eat(
      45
      /* - */
    ) && this.regexp_eatClassSetCharacter(state)) {
      var right = state.lastIntValue;
      if (left !== -1 && right !== -1 && left > right) {
        state.raise("Range out of order in character class");
      }
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatClassSetOperand = function(state) {
  if (this.regexp_eatClassSetCharacter(state)) {
    return CharSetOk;
  }
  return this.regexp_eatClassStringDisjunction(state) || this.regexp_eatNestedClass(state);
};
pp$1.regexp_eatNestedClass = function(state) {
  var start = state.pos;
  if (state.eat(
    91
    /* [ */
  )) {
    var negate = state.eat(
      94
      /* ^ */
    );
    var result = this.regexp_classContents(state);
    if (state.eat(
      93
      /* ] */
    )) {
      if (negate && result === CharSetString) {
        state.raise("Negated character class may contain strings");
      }
      return result;
    }
    state.pos = start;
  }
  if (state.eat(
    92
    /* \ */
  )) {
    var result$1 = this.regexp_eatCharacterClassEscape(state);
    if (result$1) {
      return result$1;
    }
    state.pos = start;
  }
  return null;
};
pp$1.regexp_eatClassStringDisjunction = function(state) {
  var start = state.pos;
  if (state.eatChars(
    [92, 113]
    /* \q */
  )) {
    if (state.eat(
      123
      /* { */
    )) {
      var result = this.regexp_classStringDisjunctionContents(state);
      if (state.eat(
        125
        /* } */
      )) {
        return result;
      }
    } else {
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  return null;
};
pp$1.regexp_classStringDisjunctionContents = function(state) {
  var result = this.regexp_classString(state);
  while (state.eat(
    124
    /* | */
  )) {
    if (this.regexp_classString(state) === CharSetString) {
      result = CharSetString;
    }
  }
  return result;
};
pp$1.regexp_classString = function(state) {
  var count2 = 0;
  while (this.regexp_eatClassSetCharacter(state)) {
    count2++;
  }
  return count2 === 1 ? CharSetOk : CharSetString;
};
pp$1.regexp_eatClassSetCharacter = function(state) {
  var start = state.pos;
  if (state.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatCharacterEscape(state) || this.regexp_eatClassSetReservedPunctuator(state)) {
      return true;
    }
    if (state.eat(
      98
      /* b */
    )) {
      state.lastIntValue = 8;
      return true;
    }
    state.pos = start;
    return false;
  }
  var ch = state.current();
  if (ch < 0 || ch === state.lookahead() && isClassSetReservedDoublePunctuatorCharacter(ch)) {
    return false;
  }
  if (isClassSetSyntaxCharacter(ch)) {
    return false;
  }
  state.advance();
  state.lastIntValue = ch;
  return true;
};
function isClassSetReservedDoublePunctuatorCharacter(ch) {
  return ch === 33 || ch >= 35 && ch <= 38 || ch >= 42 && ch <= 44 || ch === 46 || ch >= 58 && ch <= 64 || ch === 94 || ch === 96 || ch === 126;
}
function isClassSetSyntaxCharacter(ch) {
  return ch === 40 || ch === 41 || ch === 45 || ch === 47 || ch >= 91 && ch <= 93 || ch >= 123 && ch <= 125;
}
pp$1.regexp_eatClassSetReservedPunctuator = function(state) {
  var ch = state.current();
  if (isClassSetReservedPunctuator(ch)) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
function isClassSetReservedPunctuator(ch) {
  return ch === 33 || ch === 35 || ch === 37 || ch === 38 || ch === 44 || ch === 45 || ch >= 58 && ch <= 62 || ch === 64 || ch === 96 || ch === 126;
}
pp$1.regexp_eatClassControlLetter = function(state) {
  var ch = state.current();
  if (isDecimalDigit(ch) || ch === 95) {
    state.lastIntValue = ch % 32;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatHexEscapeSequence = function(state) {
  var start = state.pos;
  if (state.eat(
    120
    /* x */
  )) {
    if (this.regexp_eatFixedHexDigits(state, 2)) {
      return true;
    }
    if (state.switchU) {
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatDecimalDigits = function(state) {
  var start = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isDecimalDigit(ch = state.current())) {
    state.lastIntValue = 10 * state.lastIntValue + (ch - 48);
    state.advance();
  }
  return state.pos !== start;
};
function isDecimalDigit(ch) {
  return ch >= 48 && ch <= 57;
}
pp$1.regexp_eatHexDigits = function(state) {
  var start = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isHexDigit(ch = state.current())) {
    state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
    state.advance();
  }
  return state.pos !== start;
};
function isHexDigit(ch) {
  return ch >= 48 && ch <= 57 || ch >= 65 && ch <= 70 || ch >= 97 && ch <= 102;
}
function hexToInt(ch) {
  if (ch >= 65 && ch <= 70) {
    return 10 + (ch - 65);
  }
  if (ch >= 97 && ch <= 102) {
    return 10 + (ch - 97);
  }
  return ch - 48;
}
pp$1.regexp_eatLegacyOctalEscapeSequence = function(state) {
  if (this.regexp_eatOctalDigit(state)) {
    var n1 = state.lastIntValue;
    if (this.regexp_eatOctalDigit(state)) {
      var n2 = state.lastIntValue;
      if (n1 <= 3 && this.regexp_eatOctalDigit(state)) {
        state.lastIntValue = n1 * 64 + n2 * 8 + state.lastIntValue;
      } else {
        state.lastIntValue = n1 * 8 + n2;
      }
    } else {
      state.lastIntValue = n1;
    }
    return true;
  }
  return false;
};
pp$1.regexp_eatOctalDigit = function(state) {
  var ch = state.current();
  if (isOctalDigit(ch)) {
    state.lastIntValue = ch - 48;
    state.advance();
    return true;
  }
  state.lastIntValue = 0;
  return false;
};
function isOctalDigit(ch) {
  return ch >= 48 && ch <= 55;
}
pp$1.regexp_eatFixedHexDigits = function(state, length) {
  var start = state.pos;
  state.lastIntValue = 0;
  for (var i2 = 0; i2 < length; ++i2) {
    var ch = state.current();
    if (!isHexDigit(ch)) {
      state.pos = start;
      return false;
    }
    state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
    state.advance();
  }
  return true;
};
var Token = function Token2(p) {
  this.type = p.type;
  this.value = p.value;
  this.start = p.start;
  this.end = p.end;
  if (p.options.locations) {
    this.loc = new SourceLocation(p, p.startLoc, p.endLoc);
  }
  if (p.options.ranges) {
    this.range = [p.start, p.end];
  }
};
var pp = Parser.prototype;
pp.next = function(ignoreEscapeSequenceInKeyword) {
  if (!ignoreEscapeSequenceInKeyword && this.type.keyword && this.containsEsc) {
    this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword);
  }
  if (this.options.onToken) {
    this.options.onToken(new Token(this));
  }
  this.lastTokEnd = this.end;
  this.lastTokStart = this.start;
  this.lastTokEndLoc = this.endLoc;
  this.lastTokStartLoc = this.startLoc;
  this.nextToken();
};
pp.getToken = function() {
  this.next();
  return new Token(this);
};
if (typeof Symbol !== "undefined") {
  pp[Symbol.iterator] = function() {
    var this$1$1 = this;
    return {
      next: function() {
        var token = this$1$1.getToken();
        return {
          done: token.type === types$1.eof,
          value: token
        };
      }
    };
  };
}
pp.nextToken = function() {
  var curContext = this.curContext();
  if (!curContext || !curContext.preserveSpace) {
    this.skipSpace();
  }
  this.start = this.pos;
  if (this.options.locations) {
    this.startLoc = this.curPosition();
  }
  if (this.pos >= this.input.length) {
    return this.finishToken(types$1.eof);
  }
  if (curContext.override) {
    return curContext.override(this);
  } else {
    this.readToken(this.fullCharCodeAtPos());
  }
};
pp.readToken = function(code) {
  if (isIdentifierStart(code, this.options.ecmaVersion >= 6) || code === 92) {
    return this.readWord();
  }
  return this.getTokenFromCode(code);
};
pp.fullCharCodeAtPos = function() {
  var code = this.input.charCodeAt(this.pos);
  if (code <= 55295 || code >= 56320) {
    return code;
  }
  var next = this.input.charCodeAt(this.pos + 1);
  return next <= 56319 || next >= 57344 ? code : (code << 10) + next - 56613888;
};
pp.skipBlockComment = function() {
  var startLoc = this.options.onComment && this.curPosition();
  var start = this.pos, end = this.input.indexOf("*/", this.pos += 2);
  if (end === -1) {
    this.raise(this.pos - 2, "Unterminated comment");
  }
  this.pos = end + 2;
  if (this.options.locations) {
    for (var nextBreak = void 0, pos = start; (nextBreak = nextLineBreak(this.input, pos, this.pos)) > -1; ) {
      ++this.curLine;
      pos = this.lineStart = nextBreak;
    }
  }
  if (this.options.onComment) {
    this.options.onComment(
      true,
      this.input.slice(start + 2, end),
      start,
      this.pos,
      startLoc,
      this.curPosition()
    );
  }
};
pp.skipLineComment = function(startSkip) {
  var start = this.pos;
  var startLoc = this.options.onComment && this.curPosition();
  var ch = this.input.charCodeAt(this.pos += startSkip);
  while (this.pos < this.input.length && !isNewLine(ch)) {
    ch = this.input.charCodeAt(++this.pos);
  }
  if (this.options.onComment) {
    this.options.onComment(
      false,
      this.input.slice(start + startSkip, this.pos),
      start,
      this.pos,
      startLoc,
      this.curPosition()
    );
  }
};
pp.skipSpace = function() {
  loop: while (this.pos < this.input.length) {
    var ch = this.input.charCodeAt(this.pos);
    switch (ch) {
      case 32:
      case 160:
        ++this.pos;
        break;
      case 13:
        if (this.input.charCodeAt(this.pos + 1) === 10) {
          ++this.pos;
        }
      case 10:
      case 8232:
      case 8233:
        ++this.pos;
        if (this.options.locations) {
          ++this.curLine;
          this.lineStart = this.pos;
        }
        break;
      case 47:
        switch (this.input.charCodeAt(this.pos + 1)) {
          case 42:
            this.skipBlockComment();
            break;
          case 47:
            this.skipLineComment(2);
            break;
          default:
            break loop;
        }
        break;
      default:
        if (ch > 8 && ch < 14 || ch >= 5760 && nonASCIIwhitespace.test(String.fromCharCode(ch))) {
          ++this.pos;
        } else {
          break loop;
        }
    }
  }
};
pp.finishToken = function(type, val) {
  this.end = this.pos;
  if (this.options.locations) {
    this.endLoc = this.curPosition();
  }
  var prevType = this.type;
  this.type = type;
  this.value = val;
  this.updateContext(prevType);
};
pp.readToken_dot = function() {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next >= 48 && next <= 57) {
    return this.readNumber(true);
  }
  var next2 = this.input.charCodeAt(this.pos + 2);
  if (this.options.ecmaVersion >= 6 && next === 46 && next2 === 46) {
    this.pos += 3;
    return this.finishToken(types$1.ellipsis);
  } else {
    ++this.pos;
    return this.finishToken(types$1.dot);
  }
};
pp.readToken_slash = function() {
  var next = this.input.charCodeAt(this.pos + 1);
  if (this.exprAllowed) {
    ++this.pos;
    return this.readRegexp();
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.slash, 1);
};
pp.readToken_mult_modulo_exp = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  var size2 = 1;
  var tokentype = code === 42 ? types$1.star : types$1.modulo;
  if (this.options.ecmaVersion >= 7 && code === 42 && next === 42) {
    ++size2;
    tokentype = types$1.starstar;
    next = this.input.charCodeAt(this.pos + 2);
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, size2 + 1);
  }
  return this.finishOp(tokentype, size2);
};
pp.readToken_pipe_amp = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === code) {
    if (this.options.ecmaVersion >= 12) {
      var next2 = this.input.charCodeAt(this.pos + 2);
      if (next2 === 61) {
        return this.finishOp(types$1.assign, 3);
      }
    }
    return this.finishOp(code === 124 ? types$1.logicalOR : types$1.logicalAND, 2);
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(code === 124 ? types$1.bitwiseOR : types$1.bitwiseAND, 1);
};
pp.readToken_caret = function() {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.bitwiseXOR, 1);
};
pp.readToken_plus_min = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === code) {
    if (next === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 && (this.lastTokEnd === 0 || lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))) {
      this.skipLineComment(3);
      this.skipSpace();
      return this.nextToken();
    }
    return this.finishOp(types$1.incDec, 2);
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.plusMin, 1);
};
pp.readToken_lt_gt = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  var size2 = 1;
  if (next === code) {
    size2 = code === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
    if (this.input.charCodeAt(this.pos + size2) === 61) {
      return this.finishOp(types$1.assign, size2 + 1);
    }
    return this.finishOp(types$1.bitShift, size2);
  }
  if (next === 33 && code === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 && this.input.charCodeAt(this.pos + 3) === 45) {
    this.skipLineComment(4);
    this.skipSpace();
    return this.nextToken();
  }
  if (next === 61) {
    size2 = 2;
  }
  return this.finishOp(types$1.relational, size2);
};
pp.readToken_eq_excl = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === 61) {
    return this.finishOp(types$1.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2);
  }
  if (code === 61 && next === 62 && this.options.ecmaVersion >= 6) {
    this.pos += 2;
    return this.finishToken(types$1.arrow);
  }
  return this.finishOp(code === 61 ? types$1.eq : types$1.prefix, 1);
};
pp.readToken_question = function() {
  var ecmaVersion2 = this.options.ecmaVersion;
  if (ecmaVersion2 >= 11) {
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 46) {
      var next2 = this.input.charCodeAt(this.pos + 2);
      if (next2 < 48 || next2 > 57) {
        return this.finishOp(types$1.questionDot, 2);
      }
    }
    if (next === 63) {
      if (ecmaVersion2 >= 12) {
        var next2$1 = this.input.charCodeAt(this.pos + 2);
        if (next2$1 === 61) {
          return this.finishOp(types$1.assign, 3);
        }
      }
      return this.finishOp(types$1.coalesce, 2);
    }
  }
  return this.finishOp(types$1.question, 1);
};
pp.readToken_numberSign = function() {
  var ecmaVersion2 = this.options.ecmaVersion;
  var code = 35;
  if (ecmaVersion2 >= 13) {
    ++this.pos;
    code = this.fullCharCodeAtPos();
    if (isIdentifierStart(code, true) || code === 92) {
      return this.finishToken(types$1.privateId, this.readWord1());
    }
  }
  this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
};
pp.getTokenFromCode = function(code) {
  switch (code) {
    // The interpretation of a dot depends on whether it is followed
    // by a digit or another two dots.
    case 46:
      return this.readToken_dot();
    // Punctuation tokens.
    case 40:
      ++this.pos;
      return this.finishToken(types$1.parenL);
    case 41:
      ++this.pos;
      return this.finishToken(types$1.parenR);
    case 59:
      ++this.pos;
      return this.finishToken(types$1.semi);
    case 44:
      ++this.pos;
      return this.finishToken(types$1.comma);
    case 91:
      ++this.pos;
      return this.finishToken(types$1.bracketL);
    case 93:
      ++this.pos;
      return this.finishToken(types$1.bracketR);
    case 123:
      ++this.pos;
      return this.finishToken(types$1.braceL);
    case 125:
      ++this.pos;
      return this.finishToken(types$1.braceR);
    case 58:
      ++this.pos;
      return this.finishToken(types$1.colon);
    case 96:
      if (this.options.ecmaVersion < 6) {
        break;
      }
      ++this.pos;
      return this.finishToken(types$1.backQuote);
    case 48:
      var next = this.input.charCodeAt(this.pos + 1);
      if (next === 120 || next === 88) {
        return this.readRadixNumber(16);
      }
      if (this.options.ecmaVersion >= 6) {
        if (next === 111 || next === 79) {
          return this.readRadixNumber(8);
        }
        if (next === 98 || next === 66) {
          return this.readRadixNumber(2);
        }
      }
    // Anything else beginning with a digit is an integer, octal
    // number, or float.
    case 49:
    case 50:
    case 51:
    case 52:
    case 53:
    case 54:
    case 55:
    case 56:
    case 57:
      return this.readNumber(false);
    // Quotes produce strings.
    case 34:
    case 39:
      return this.readString(code);
    // Operators are parsed inline in tiny state machines. '=' (61) is
    // often referred to. `finishOp` simply skips the amount of
    // characters it is given as second argument, and returns a token
    // of the type given by its first argument.
    case 47:
      return this.readToken_slash();
    case 37:
    case 42:
      return this.readToken_mult_modulo_exp(code);
    case 124:
    case 38:
      return this.readToken_pipe_amp(code);
    case 94:
      return this.readToken_caret();
    case 43:
    case 45:
      return this.readToken_plus_min(code);
    case 60:
    case 62:
      return this.readToken_lt_gt(code);
    case 61:
    case 33:
      return this.readToken_eq_excl(code);
    case 63:
      return this.readToken_question();
    case 126:
      return this.finishOp(types$1.prefix, 1);
    case 35:
      return this.readToken_numberSign();
  }
  this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
};
pp.finishOp = function(type, size2) {
  var str = this.input.slice(this.pos, this.pos + size2);
  this.pos += size2;
  return this.finishToken(type, str);
};
pp.readRegexp = function() {
  var escaped, inClass, start = this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(start, "Unterminated regular expression");
    }
    var ch = this.input.charAt(this.pos);
    if (lineBreak.test(ch)) {
      this.raise(start, "Unterminated regular expression");
    }
    if (!escaped) {
      if (ch === "[") {
        inClass = true;
      } else if (ch === "]" && inClass) {
        inClass = false;
      } else if (ch === "/" && !inClass) {
        break;
      }
      escaped = ch === "\\";
    } else {
      escaped = false;
    }
    ++this.pos;
  }
  var pattern = this.input.slice(start, this.pos);
  ++this.pos;
  var flagsStart = this.pos;
  var flags = this.readWord1();
  if (this.containsEsc) {
    this.unexpected(flagsStart);
  }
  var state = this.regexpState || (this.regexpState = new RegExpValidationState(this));
  state.reset(start, pattern, flags);
  this.validateRegExpFlags(state);
  this.validateRegExpPattern(state);
  var value2 = null;
  try {
    value2 = new RegExp(pattern, flags);
  } catch (e) {
  }
  return this.finishToken(types$1.regexp, { pattern, flags, value: value2 });
};
pp.readInt = function(radix, len, maybeLegacyOctalNumericLiteral) {
  var allowSeparators = this.options.ecmaVersion >= 12 && len === void 0;
  var isLegacyOctalNumericLiteral = maybeLegacyOctalNumericLiteral && this.input.charCodeAt(this.pos) === 48;
  var start = this.pos, total = 0, lastCode = 0;
  for (var i2 = 0, e = len == null ? Infinity : len; i2 < e; ++i2, ++this.pos) {
    var code = this.input.charCodeAt(this.pos), val = void 0;
    if (allowSeparators && code === 95) {
      if (isLegacyOctalNumericLiteral) {
        this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals");
      }
      if (lastCode === 95) {
        this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore");
      }
      if (i2 === 0) {
        this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits");
      }
      lastCode = code;
      continue;
    }
    if (code >= 97) {
      val = code - 97 + 10;
    } else if (code >= 65) {
      val = code - 65 + 10;
    } else if (code >= 48 && code <= 57) {
      val = code - 48;
    } else {
      val = Infinity;
    }
    if (val >= radix) {
      break;
    }
    lastCode = code;
    total = total * radix + val;
  }
  if (allowSeparators && lastCode === 95) {
    this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits");
  }
  if (this.pos === start || len != null && this.pos - start !== len) {
    return null;
  }
  return total;
};
function stringToNumber(str, isLegacyOctalNumericLiteral) {
  if (isLegacyOctalNumericLiteral) {
    return parseInt(str, 8);
  }
  return parseFloat(str.replace(/_/g, ""));
}
function stringToBigInt(str) {
  if (typeof BigInt !== "function") {
    return null;
  }
  return BigInt(str.replace(/_/g, ""));
}
pp.readRadixNumber = function(radix) {
  var start = this.pos;
  this.pos += 2;
  var val = this.readInt(radix);
  if (val == null) {
    this.raise(this.start + 2, "Expected number in radix " + radix);
  }
  if (this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110) {
    val = stringToBigInt(this.input.slice(start, this.pos));
    ++this.pos;
  } else if (isIdentifierStart(this.fullCharCodeAtPos())) {
    this.raise(this.pos, "Identifier directly after number");
  }
  return this.finishToken(types$1.num, val);
};
pp.readNumber = function(startsWithDot) {
  var start = this.pos;
  if (!startsWithDot && this.readInt(10, void 0, true) === null) {
    this.raise(start, "Invalid number");
  }
  var octal = this.pos - start >= 2 && this.input.charCodeAt(start) === 48;
  if (octal && this.strict) {
    this.raise(start, "Invalid number");
  }
  var next = this.input.charCodeAt(this.pos);
  if (!octal && !startsWithDot && this.options.ecmaVersion >= 11 && next === 110) {
    var val$1 = stringToBigInt(this.input.slice(start, this.pos));
    ++this.pos;
    if (isIdentifierStart(this.fullCharCodeAtPos())) {
      this.raise(this.pos, "Identifier directly after number");
    }
    return this.finishToken(types$1.num, val$1);
  }
  if (octal && /[89]/.test(this.input.slice(start, this.pos))) {
    octal = false;
  }
  if (next === 46 && !octal) {
    ++this.pos;
    this.readInt(10);
    next = this.input.charCodeAt(this.pos);
  }
  if ((next === 69 || next === 101) && !octal) {
    next = this.input.charCodeAt(++this.pos);
    if (next === 43 || next === 45) {
      ++this.pos;
    }
    if (this.readInt(10) === null) {
      this.raise(start, "Invalid number");
    }
  }
  if (isIdentifierStart(this.fullCharCodeAtPos())) {
    this.raise(this.pos, "Identifier directly after number");
  }
  var val = stringToNumber(this.input.slice(start, this.pos), octal);
  return this.finishToken(types$1.num, val);
};
pp.readCodePoint = function() {
  var ch = this.input.charCodeAt(this.pos), code;
  if (ch === 123) {
    if (this.options.ecmaVersion < 6) {
      this.unexpected();
    }
    var codePos = ++this.pos;
    code = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos);
    ++this.pos;
    if (code > 1114111) {
      this.invalidStringToken(codePos, "Code point out of bounds");
    }
  } else {
    code = this.readHexChar(4);
  }
  return code;
};
pp.readString = function(quote) {
  var out = "", chunkStart = ++this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(this.start, "Unterminated string constant");
    }
    var ch = this.input.charCodeAt(this.pos);
    if (ch === quote) {
      break;
    }
    if (ch === 92) {
      out += this.input.slice(chunkStart, this.pos);
      out += this.readEscapedChar(false);
      chunkStart = this.pos;
    } else if (ch === 8232 || ch === 8233) {
      if (this.options.ecmaVersion < 10) {
        this.raise(this.start, "Unterminated string constant");
      }
      ++this.pos;
      if (this.options.locations) {
        this.curLine++;
        this.lineStart = this.pos;
      }
    } else {
      if (isNewLine(ch)) {
        this.raise(this.start, "Unterminated string constant");
      }
      ++this.pos;
    }
  }
  out += this.input.slice(chunkStart, this.pos++);
  return this.finishToken(types$1.string, out);
};
var INVALID_TEMPLATE_ESCAPE_ERROR = {};
pp.tryReadTemplateToken = function() {
  this.inTemplateElement = true;
  try {
    this.readTmplToken();
  } catch (err2) {
    if (err2 === INVALID_TEMPLATE_ESCAPE_ERROR) {
      this.readInvalidTemplateToken();
    } else {
      throw err2;
    }
  }
  this.inTemplateElement = false;
};
pp.invalidStringToken = function(position, message) {
  if (this.inTemplateElement && this.options.ecmaVersion >= 9) {
    throw INVALID_TEMPLATE_ESCAPE_ERROR;
  } else {
    this.raise(position, message);
  }
};
pp.readTmplToken = function() {
  var out = "", chunkStart = this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(this.start, "Unterminated template");
    }
    var ch = this.input.charCodeAt(this.pos);
    if (ch === 96 || ch === 36 && this.input.charCodeAt(this.pos + 1) === 123) {
      if (this.pos === this.start && (this.type === types$1.template || this.type === types$1.invalidTemplate)) {
        if (ch === 36) {
          this.pos += 2;
          return this.finishToken(types$1.dollarBraceL);
        } else {
          ++this.pos;
          return this.finishToken(types$1.backQuote);
        }
      }
      out += this.input.slice(chunkStart, this.pos);
      return this.finishToken(types$1.template, out);
    }
    if (ch === 92) {
      out += this.input.slice(chunkStart, this.pos);
      out += this.readEscapedChar(true);
      chunkStart = this.pos;
    } else if (isNewLine(ch)) {
      out += this.input.slice(chunkStart, this.pos);
      ++this.pos;
      switch (ch) {
        case 13:
          if (this.input.charCodeAt(this.pos) === 10) {
            ++this.pos;
          }
        case 10:
          out += "\n";
          break;
        default:
          out += String.fromCharCode(ch);
          break;
      }
      if (this.options.locations) {
        ++this.curLine;
        this.lineStart = this.pos;
      }
      chunkStart = this.pos;
    } else {
      ++this.pos;
    }
  }
};
pp.readInvalidTemplateToken = function() {
  for (; this.pos < this.input.length; this.pos++) {
    switch (this.input[this.pos]) {
      case "\\":
        ++this.pos;
        break;
      case "$":
        if (this.input[this.pos + 1] !== "{") {
          break;
        }
      // fall through
      case "`":
        return this.finishToken(types$1.invalidTemplate, this.input.slice(this.start, this.pos));
      case "\r":
        if (this.input[this.pos + 1] === "\n") {
          ++this.pos;
        }
      // fall through
      case "\n":
      case "\u2028":
      case "\u2029":
        ++this.curLine;
        this.lineStart = this.pos + 1;
        break;
    }
  }
  this.raise(this.start, "Unterminated template");
};
pp.readEscapedChar = function(inTemplate) {
  var ch = this.input.charCodeAt(++this.pos);
  ++this.pos;
  switch (ch) {
    case 110:
      return "\n";
    // 'n' -> '\n'
    case 114:
      return "\r";
    // 'r' -> '\r'
    case 120:
      return String.fromCharCode(this.readHexChar(2));
    // 'x'
    case 117:
      return codePointToString(this.readCodePoint());
    // 'u'
    case 116:
      return "	";
    // 't' -> '\t'
    case 98:
      return "\b";
    // 'b' -> '\b'
    case 118:
      return "\v";
    // 'v' -> '\u000b'
    case 102:
      return "\f";
    // 'f' -> '\f'
    case 13:
      if (this.input.charCodeAt(this.pos) === 10) {
        ++this.pos;
      }
    // '\r\n'
    case 10:
      if (this.options.locations) {
        this.lineStart = this.pos;
        ++this.curLine;
      }
      return "";
    case 56:
    case 57:
      if (this.strict) {
        this.invalidStringToken(
          this.pos - 1,
          "Invalid escape sequence"
        );
      }
      if (inTemplate) {
        var codePos = this.pos - 1;
        this.invalidStringToken(
          codePos,
          "Invalid escape sequence in template string"
        );
      }
    default:
      if (ch >= 48 && ch <= 55) {
        var octalStr = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0];
        var octal = parseInt(octalStr, 8);
        if (octal > 255) {
          octalStr = octalStr.slice(0, -1);
          octal = parseInt(octalStr, 8);
        }
        this.pos += octalStr.length - 1;
        ch = this.input.charCodeAt(this.pos);
        if ((octalStr !== "0" || ch === 56 || ch === 57) && (this.strict || inTemplate)) {
          this.invalidStringToken(
            this.pos - 1 - octalStr.length,
            inTemplate ? "Octal literal in template string" : "Octal literal in strict mode"
          );
        }
        return String.fromCharCode(octal);
      }
      if (isNewLine(ch)) {
        if (this.options.locations) {
          this.lineStart = this.pos;
          ++this.curLine;
        }
        return "";
      }
      return String.fromCharCode(ch);
  }
};
pp.readHexChar = function(len) {
  var codePos = this.pos;
  var n = this.readInt(16, len);
  if (n === null) {
    this.invalidStringToken(codePos, "Bad character escape sequence");
  }
  return n;
};
pp.readWord1 = function() {
  this.containsEsc = false;
  var word = "", first = true, chunkStart = this.pos;
  var astral = this.options.ecmaVersion >= 6;
  while (this.pos < this.input.length) {
    var ch = this.fullCharCodeAtPos();
    if (isIdentifierChar(ch, astral)) {
      this.pos += ch <= 65535 ? 1 : 2;
    } else if (ch === 92) {
      this.containsEsc = true;
      word += this.input.slice(chunkStart, this.pos);
      var escStart = this.pos;
      if (this.input.charCodeAt(++this.pos) !== 117) {
        this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX");
      }
      ++this.pos;
      var esc = this.readCodePoint();
      if (!(first ? isIdentifierStart : isIdentifierChar)(esc, astral)) {
        this.invalidStringToken(escStart, "Invalid Unicode escape");
      }
      word += codePointToString(esc);
      chunkStart = this.pos;
    } else {
      break;
    }
    first = false;
  }
  return word + this.input.slice(chunkStart, this.pos);
};
pp.readWord = function() {
  var word = this.readWord1();
  var type = types$1.name;
  if (this.keywords.test(word)) {
    type = keywords[word];
  }
  return this.finishToken(type, word);
};
var version = "8.15.0";
Parser.acorn = {
  Parser,
  version,
  defaultOptions,
  Position,
  SourceLocation,
  getLineInfo,
  Node,
  TokenType,
  tokTypes: types$1,
  keywordTypes: keywords,
  TokContext,
  tokContexts: types,
  isIdentifierChar,
  isIdentifierStart,
  Token,
  isNewLine,
  lineBreak,
  lineBreakG,
  nonASCIIwhitespace
};
function parse3(input, options) {
  return Parser.parse(input, options);
}

// src/ai/logicVM.mjs
var logicLimits = Object.freeze({
  source: 16384,
  nodes: 6e3,
  steps: 8e4,
  array: 2048,
  fields: 256,
  string: 4096,
  nesting: 80,
  calls: 24,
  dataDepth: 24
});
var L = logicLimits;
var own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var forbidden = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor",
  "caller",
  "callee",
  "arguments",
  "__defineGetter__",
  "__defineSetter__",
  "__lookupGetter__",
  "__lookupSetter__",
  "eval",
  "Function",
  "globalThis",
  "window",
  "self",
  "document",
  "location",
  "navigator",
  "localStorage",
  "sessionStorage",
  "fetch",
  "XMLHttpRequest",
  "WebSocket",
  "Worker",
  "process",
  "require",
  "module",
  "exports",
  "global",
  "Reflect",
  "Proxy",
  "importScripts",
  "setTimeout",
  "setInterval",
  "requestAnimationFrame",
  "postMessage"
]);
var methods = new Set(
  "push pop splice shift unshift indexOf includes slice fill reverse join charAt toLowerCase toUpperCase trim toFixed".split(
    " "
  )
);
var numeric = new Set(
  "abs acos acosh asin asinh atan atanh atan2 cbrt ceil clz32 cos cosh exp expm1 floor fround hypot imul log log10 log1p log2 max min pow random round sign sin sinh sqrt tan tanh trunc".split(
    " "
  )
);
var constants = new Set(
  "E LN10 LN2 LOG10E LOG2E PI SQRT1_2 SQRT2".split(" ")
);
var operators = new Set(
  "+ - * / % ** < <= > >= == != === !== | ^ & << >> >>>".split(" ")
);
var simple = new Set(
  "Program BlockStatement EmptyStatement ExpressionStatement VariableDeclaration VariableDeclarator ReturnStatement IfStatement WhileStatement DoWhileStatement ForStatement ForOfStatement BreakStatement ContinueStatement SwitchStatement SwitchCase FunctionDeclaration Identifier Literal ObjectExpression ArrayExpression Property UnaryExpression BinaryExpression LogicalExpression ConditionalExpression AssignmentExpression UpdateExpression MemberExpression CallExpression TemplateLiteral TemplateElement SequenceExpression".split(
    " "
  )
);
function fail(n, message) {
  const p = n?.loc?.start;
  throw Error(
    "\u6E38\u620F\u903B\u8F91" + (p ? "\u7B2C " + p.line + " \u884C\u7B2C " + (p.column + 1) + " \u5217" : "") + "\uFF0C" + message
  );
}
function checkKey(k, n) {
  if (typeof k !== "number" && typeof k !== "string")
    fail(n, "\u5B57\u6BB5\u540D\u5FC5\u987B\u662F\u6570\u5B57\u6216\u5B57\u7B26\u4E32");
  k = String(k);
  if (forbidden.has(k) || k.length > 128)
    fail(n, "\u4E0D\u5141\u8BB8\u8BBF\u95EE\u6B64\u5B57\u6BB5 " + k.slice(0, 36));
  return k;
}
function check(program) {
  let count2 = 0;
  function walk(n, depth) {
    if (!n) return;
    if (++count2 > L.nodes || depth > L.nesting)
      fail(n, "\u8BED\u6CD5\u8FC7\u957F\u6216\u5D4C\u5957\u8FC7\u6DF1\uFF0C\u8BF7\u7CBE\u7B80");
    if (!simple.has(n.type)) fail(n, "\u4E0D\u652F\u6301\u8BED\u6CD5 " + n.type);
    if (n.async || n.generator || n.await || n.optional || n.label || n.regex || n.bigint != null)
      fail(n, "\u4E0D\u652F\u6301\u5F02\u6B65\u3001\u751F\u6210\u5668\u3001\u6807\u7B7E\u3001\u6B63\u5219\u3001\u5927\u6574\u6570\u6216\u53EF\u9009\u94FE");
    switch (n.type) {
      case "Identifier":
        checkKey(n.name, n);
        break;
      case "Literal":
        if (typeof n.value === "string" && n.value.length > L.string || typeof n.value === "number" && !Number.isFinite(n.value))
          fail(n, "\u5B57\u9762\u91CF\u8D85\u51FA\u8303\u56F4");
        break;
      case "TemplateElement":
        if (n.value.cooked.length > L.string) fail(n, "\u5B57\u7B26\u4E32\u8FC7\u957F");
        break;
      case "ArrayExpression":
        if (n.elements.length > L.array) fail(n, "\u6570\u7EC4\u592A\u957F");
        break;
      case "ObjectExpression":
        if (n.properties.length > L.fields) fail(n, "\u5BF9\u8C61\u5B57\u6BB5\u8FC7\u591A");
        break;
      case "Property":
        if (n.kind !== "init" || n.method) fail(n, "\u5BF9\u8C61\u53EA\u80FD\u4FDD\u5B58\u6570\u636E");
        if (!n.computed)
          checkKey(n.key.type === "Identifier" ? n.key.name : n.key.value, n);
        break;
      case "MemberExpression":
        if (n.computed && n.property.type === "Literal")
          checkKey(n.property.value, n);
        break;
      case "CallExpression": {
        const c = n.callee;
        if (c.type === "MemberExpression") {
          const key = c.property.name;
          if (c.computed || !(methods.has(key) || c.object.name === "Math" && numeric.has(key) || c.object.name === "Array" && key === "isArray"))
            fail(n, "\u4E0D\u652F\u6301\u52A8\u6001\u8C03\u7528\u6216\u6B64\u65B9\u6CD5 " + (key ?? ""));
        } else if (c.type !== "Identifier") fail(n, "\u53EA\u80FD\u76F4\u63A5\u8C03\u7528\u5DF2\u77E5\u51FD\u6570");
        if (n.arguments.length > 64) fail(n, "\u4F20\u5165\u53C2\u6570\u8FC7\u591A");
        break;
      }
      case "UnaryExpression":
        if (!["-", "+", "!", "~", "typeof"].includes(n.operator))
          fail(n, "\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26 " + n.operator);
        break;
      case "BinaryExpression":
        if (!operators.has(n.operator)) fail(n, "\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26 " + n.operator);
        break;
      case "AssignmentExpression":
        if (n.operator !== "=" && !operators.has(n.operator.slice(0, -1)) && !["||=", "&&=", "??="].includes(n.operator))
          fail(n, "\u4E0D\u652F\u6301\u590D\u5408\u8D4B\u503C");
        break;
      case "FunctionDeclaration":
        if (!n.id || n.params.length > 32 || n.params.some((p) => p.type !== "Identifier"))
          fail(n, "\u8BF7\u7528\u5177\u540D\u51FD\u6570\u548C\u7B80\u5355\u53C2\u6570");
        break;
      case "VariableDeclarator":
        if (n.id.type !== "Identifier") fail(n, "\u8BF7\u4F7F\u7528\u7B80\u5355\u53D8\u91CF\u540D");
        break;
    }
    for (const k of Object.keys(n)) {
      const v = n[k];
      if (Array.isArray(v)) {
        for (const x of v) walk(x, depth + 1);
      } else if (v && typeof v.type === "string") walk(v, depth + 1);
    }
  }
  walk(program, 0);
}
function primitive(v, n) {
  if (v !== null && typeof v === "object" || typeof v === "function" || typeof v === "symbol" || typeof v === "bigint")
    fail(n, "\u9700\u8981\u57FA\u7840\u503C\uFF0C\u4E0D\u80FD\u81EA\u52A8\u8F6C\u6362\u5BF9\u8C61\u6216\u6570\u7EC4");
  return v;
}
function scalar(v, n) {
  primitive(v, n);
  if (typeof v === "number" && !Number.isFinite(v))
    fail(n, "\u8BA1\u7B97\u7ED3\u679C\u4E0D\u662F\u6709\u9650\u6570\u5B57");
  if (typeof v === "string" && v.length > L.string) fail(n, "\u5B57\u7B26\u4E32\u592A\u957F");
  return v;
}
function num(v, n) {
  return scalar(Number(primitive(v, n)), n);
}
function binary(op, a, b, n) {
  if (op === "===") return a === b;
  if (op === "!==") return a !== b;
  if (op === "==" || op === "!=") {
    const same = a !== null && typeof a === "object" || b !== null && typeof b === "object" ? a === b : a == b;
    return op === "==" ? same : !same;
  }
  primitive(a, n);
  primitive(b, n);
  switch (op) {
    case "+":
      return scalar(a + b, n);
    case "-":
      return scalar(a - b, n);
    case "*":
      return scalar(a * b, n);
    case "/":
      return scalar(a / b, n);
    case "%":
      return scalar(a % b, n);
    case "**":
      return scalar(a ** b, n);
    case "&":
      return a & b;
    case "|":
      return a | b;
    case "^":
      return a ^ b;
    case "<<":
      return a << b;
    case ">>":
      return a >> b;
    case ">>>":
      return a >>> b;
    case "<":
      return a < b;
    case ">":
      return a > b;
    case "<=":
      return a <= b;
    case ">=":
      return a >= b;
    default:
      fail(n, "\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26 " + op);
  }
}
function scope(parent = null, local = false) {
  const env = {
    parent,
    values: /* @__PURE__ */ Object.create(null),
    fixed: /* @__PURE__ */ new Set(),
    helpers: /* @__PURE__ */ Object.create(null)
  };
  env.local = local || !parent ? env : parent.local;
  return env;
}
function lookup(env, name) {
  for (let p = env; p; p = p.parent)
    if (own(p.values, name) || own(p.helpers, name)) return p;
}
function bind(env, name, value2, kind, n) {
  const target = kind === "var" ? env.local : env;
  if (target.fixed.has(name) || own(target.helpers, name))
    fail(n, "\u4E0D\u53EF\u91CD\u590D\u58F0\u660E " + name);
  target.values[name] = value2;
  if (kind === "const") target.fixed.add(name);
}
function arraySize(v, n) {
  if (!Number.isInteger(v) || v < 0 || v > L.array)
    fail(n, "\u6570\u7EC4\u957F\u5EA6\u9700\u5728 0 \u5230 " + L.array + " \u4E4B\u95F4");
  return v;
}
function field(obj, key, n) {
  if (!own(obj, key)) return;
  const d = Object.getOwnPropertyDescriptor(obj, key);
  if (!d || !("value" in d) || typeof d.value === "function")
    fail(n, "\u4E0D\u5141\u8BB8\u8BFB\u53D6\u65B9\u6CD5\u548C\u8BBF\u95EE\u5668");
  return d.value;
}
var isData = (x) => x !== null && typeof x === "object";
function run(program, bindings) {
  let remaining = L.steps, calls = 0;
  const spend = (n, units = 1) => {
    remaining -= units;
    if (remaining < 0) fail(n, "\u5355\u6B21\u6267\u884C\u8D85\u8FC7 " + L.steps + " \u6B65\uFF0C\u8BF7\u7F29\u77ED\u5FAA\u73AF");
  };
  const globalScope = scope(), functions = /* @__PURE__ */ Object.create(null);
  function inspect(v, n, excluded = null, depth = 0) {
    spend(n);
    if (!isData(v)) return scalar(v, n);
    if (v === excluded || depth > L.dataDepth)
      fail(n, "\u5BF9\u8C61\u5FAA\u73AF\u5F15\u7528\u6216\u5C42\u7EA7\u8FC7\u6DF1");
    const arr = Array.isArray(v);
    const proto = Object.getPrototypeOf(v);
    if (arr ? proto !== Array.prototype : proto !== null && proto !== Object.prototype)
      fail(n, "\u53EA\u63A5\u53D7\u666E\u901A\u5BF9\u8C61\u548C\u6570\u7EC4");
    if (arr) arraySize(v.length, n);
    const keys = Object.getOwnPropertyNames(v);
    if (!arr && keys.length > L.fields) fail(n, "\u5BF9\u8C61\u5B57\u6BB5\u8FC7\u591A");
    if (arr) spend(n, Math.max(0, v.length - (keys.length - 1)));
    for (const k of keys) {
      if (arr && k === "length") continue;
      if (arr && !/^(0|[1-9]\d*)$/.test(k)) fail(n, "\u6570\u7EC4\u53EA\u80FD\u5E26\u6709\u6574\u6570\u4E0B\u6807");
      const d = Object.getOwnPropertyDescriptor(v, k);
      if (!d.enumerable || !("value" in d))
        fail(n, "\u4E0D\u5141\u8BB8\u8BFB\u53D6\u9690\u85CF\u5B57\u6BB5\u6216\u8BBF\u95EE\u5668");
      checkKey(k, n);
      inspect(d.value, n, excluded, depth + 1);
    }
    return v;
  }
  for (const name of Object.keys(bindings)) {
    const d = Object.getOwnPropertyDescriptor(bindings, name);
    if (!d || !("value" in d)) fail(program, "\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BBF\u95EE\u5668");
    if (typeof d.value === "function") functions[name] = d.value;
    else bind(globalScope, name, inspect(d.value, program), "const", program);
  }
  function write(obj, k, v, n) {
    if (!isData(obj)) fail(n, "\u53EA\u80FD\u4FEE\u6539\u6570\u7EC4\u548C\u5BF9\u8C61");
    if (isData(v)) inspect(v, n, obj);
    if (Array.isArray(obj)) {
      if (k === "length") {
        obj.length = arraySize(v, n);
        return v;
      }
      if (!/^(0|[1-9]\d*)$/.test(k) || Number(k) >= L.array)
        fail(n, "\u6570\u7EC4\u4E0B\u6807\u8D85\u51FA\u8303\u56F4");
    } else if (!own(obj, k) && Object.keys(obj).length >= L.fields)
      fail(n, "\u5BF9\u8C61\u5B57\u6BB5\u8FC7\u591A");
    if (own(obj, k)) {
      if (!Object.getOwnPropertyDescriptor(obj, k).writable)
        fail(n, "\u8BE5\u5B57\u6BB5\u4E3A\u53EA\u8BFB");
      obj[k] = v;
    } else
      Object.defineProperty(obj, k, {
        value: v,
        writable: true,
        configurable: true,
        enumerable: true
      });
    return v;
  }
  function ref2(n, e) {
    if (n.type === "Identifier") {
      const name = n.name, owner = lookup(e, name);
      if (!owner) fail(n, "\u672A\u5B9A\u4E49\u53D8\u91CF " + name);
      if (owner.fixed.has(name) || own(owner.helpers, name))
        fail(n, "\u4E0D\u53EF\u66FF\u6362\u53EA\u8BFB\u53D8\u91CF " + name);
      return {
        get: () => owner.values[name],
        set: (v) => owner.values[name] = v
      };
    }
    if (n.type !== "MemberExpression") fail(n, "\u65E0\u6548\u8D4B\u503C\u4F4D\u7F6E");
    const o = read(n.object, e), k = keyOf(n, e);
    if (!isData(o)) fail(n, "\u8D4B\u503C\u76EE\u6807\u4E0D\u662F\u5BF9\u8C61\u6216\u6570\u7EC4");
    return { get: () => field(o, k, n), set: (v) => write(o, k, v, n) };
  }
  function keyOf(n, e) {
    return n.computed ? checkKey(read(n.property, e), n) : n.property.name;
  }
  function method(o, key, args, n) {
    const [a, b] = args;
    if (typeof o === "number" && key === "toFixed")
      return o.toFixed(Math.min(16, Math.max(0, num(a ?? 0, n))));
    if (typeof o === "string") {
      spend(n, 1 + Math.floor(o.length / 64));
      if (key === "charAt") return o.charAt(num(a ?? 0, n));
      if (key === "toUpperCase") return scalar(o.toUpperCase(), n);
      if (key === "toLowerCase") return scalar(o.toLowerCase(), n);
      if (key === "trim") return o.trim();
      if (key === "indexOf") return o.indexOf(primitive(a, n), num(b ?? 0, n));
      if (key === "includes")
        return o.includes(primitive(a, n), num(b ?? 0, n));
      if (key === "slice")
        return o.slice(num(a ?? 0, n), num(b ?? o.length, n));
    }
    if (!Array.isArray(o)) fail(n, "\u6B64\u6570\u636E\u4E0D\u652F\u6301\u65B9\u6CD5 " + key);
    spend(n, key === "push" || key === "pop" ? 1 : o.length + 1);
    if (key === "pop") return o.pop();
    if (key === "shift") return o.shift();
    if (key === "reverse") return o.reverse();
    if (key === "indexOf") return o.indexOf(a, num(b ?? 0, n));
    if (key === "includes") return o.includes(a, num(b ?? 0, n));
    if (key === "slice") return o.slice(num(a ?? 0, n), num(b ?? o.length, n));
    if (key === "join") {
      const sep = String(primitive(a ?? ",", n));
      let out = "";
      for (let i2 = 0; i2 < o.length; i2++)
        out = scalar(
          out + (i2 ? sep : "") + String(primitive(o[i2] ?? "", n)),
          n
        );
      return out;
    }
    if (key === "fill") {
      if (isData(a)) inspect(a, n, o);
      return o.fill(a, num(b ?? 0, n), num(args[2] ?? o.length, n));
    }
    if (key === "push" || key === "unshift") {
      arraySize(o.length + args.length, n);
      for (const v of args) if (isData(v)) inspect(v, n, o);
      return key === "push" ? o.push(...args) : o.unshift(...args);
    }
    if (key === "splice") {
      if (args.length === 0) return [];
      let pos = Math.trunc(num(a, n));
      pos = pos < 0 ? Math.max(0, o.length + pos) : Math.min(pos, o.length);
      const count2 = args.length === 1 ? o.length - pos : Math.max(0, Math.min(o.length - pos, Math.trunc(num(b, n))));
      const insert = args.slice(2);
      arraySize(o.length - count2 + insert.length, n);
      for (const v of insert) if (isData(v)) inspect(v, n, o);
      return o.splice(pos, count2, ...insert);
    }
    fail(n, "\u4E0D\u652F\u6301\u7684\u6570\u7EC4\u65B9\u6CD5 " + key);
  }
  function invoke(n, e) {
    const c = n.callee;
    const builtins = c.type === "MemberExpression" && (c.object.name === "Math" || c.object.name === "Array");
    const receiver = c.type === "MemberExpression" && !builtins ? read(c.object, e) : void 0;
    const args = n.arguments.map((a2) => read(a2, e));
    if (c.type === "MemberExpression") {
      const k = c.property.name;
      if (c.object.name === "Math") {
        if (!numeric.has(k)) fail(n, "\u672A\u77E5\u6570\u5B66\u65B9\u6CD5 " + k);
        if (k === "random" && own(functions, "random"))
          return num(functions.random(), n);
        return scalar(Math[k](...args.map((v) => num(v, n))), n);
      }
      if (c.object.name === "Array" && k === "isArray")
        return Array.isArray(args[0]);
      return method(receiver, k, args, n);
    }
    const name = c.name;
    const owner = lookup(e, name);
    if (owner) {
      const helper = owner.helpers[name];
      if (!helper) fail(n, "\u53D8\u91CF\u4E0D\u80FD\u4F5C\u4E3A\u51FD\u6570\u8C03\u7528 " + name);
      if (++calls > L.calls) fail(n, "\u8C03\u7528\u5C42\u7EA7\u8FC7\u6DF1\uFF0C\u68C0\u67E5\u9012\u5F52");
      const local = scope(helper.env, true);
      helper.node.params.forEach(
        (param, i2) => bind(local, param.name, args[i2], "let", param)
      );
      const result = block(helper.node.body.body, local);
      calls--;
      return result?.value;
    }
    if (own(functions, name)) {
      for (const arg of args) if (isData(arg)) inspect(arg, n);
      let result;
      try {
        result = functions[name](...args);
      } catch (err2) {
        fail(
          n,
          name + " \u8C03\u7528\u5931\u8D25" + (typeof err2?.message === "string" ? "\uFF0C" + err2.message.slice(0, 100) : "")
        );
      }
      return inspect(result, n);
    }
    const a = args[0];
    switch (name) {
      case "Array": {
        if (args.length === 1 && typeof a === "number") {
          arraySize(a, n);
          spend(n, a);
          return Array(a);
        }
        return args;
      }
      case "Number":
        return num(a, n);
      case "Boolean":
        return Boolean(a);
      case "String":
        return scalar(String(primitive(a, n)), n);
      case "parseInt":
        return scalar(parseInt(primitive(a, n), num(args[1] ?? 10, n)), n);
      case "parseFloat":
        return scalar(parseFloat(primitive(a, n)), n);
      case "isFinite":
        return Number.isFinite(a);
      case "isNaN":
        return Number.isNaN(a);
      default:
        fail(n, "\u672A\u5B9A\u4E49\u51FD\u6570 " + name);
    }
  }
  function short(op, a) {
    return op === "&&" ? !a : op === "||" ? !!a : op === "??" ? a != null : false;
  }
  function read(n, e) {
    spend(n);
    switch (n.type) {
      case "Identifier": {
        if (n.name === "undefined") return void 0;
        const owner = lookup(e, n.name);
        if (!owner || !own(owner.values, n.name))
          fail(n, "\u672A\u5B9A\u4E49\u53D8\u91CF " + n.name);
        return owner.values[n.name];
      }
      case "Literal":
        return n.value;
      case "ArrayExpression":
        return n.elements.map((el) => el ? read(el, e) : void 0);
      case "ObjectExpression": {
        const dict = /* @__PURE__ */ Object.create(null);
        for (const p of n.properties) {
          const k = p.computed ? checkKey(read(p.key, e), p) : p.key.type === "Identifier" ? p.key.name : String(p.key.value);
          dict[k] = read(p.value, e);
        }
        return dict;
      }
      case "TemplateLiteral": {
        let str = n.quasis[0].value.cooked;
        for (let i2 = 0; i2 < n.expressions.length; i2++)
          str = scalar(
            str + String(primitive(read(n.expressions[i2], e), n)) + n.quasis[i2 + 1].value.cooked,
            n
          );
        return str;
      }
      case "SequenceExpression": {
        let v;
        for (const expr of n.expressions) v = read(expr, e);
        return v;
      }
      case "UnaryExpression": {
        const a = read(n.argument, e);
        switch (n.operator) {
          case "!":
            return !a;
          case "typeof":
            return typeof a;
          case "+":
            return num(a, n);
          case "-":
            return -num(a, n);
          case "~":
            return ~num(a, n);
        }
        fail(n, "\u4E0D\u652F\u6301\u4E00\u5143\u64CD\u4F5C");
      }
      case "BinaryExpression":
        return binary(n.operator, read(n.left, e), read(n.right, e), n);
      case "LogicalExpression": {
        const a = read(n.left, e);
        return short(n.operator, a) ? a : read(n.right, e);
      }
      case "ConditionalExpression":
        return read(n.test, e) ? read(n.consequent, e) : read(n.alternate, e);
      case "MemberExpression": {
        if (n.object.name === "Math") {
          if (n.computed || !constants.has(n.property.name))
            fail(n, "\u53EA\u5141\u8BB8\u8BFB\u53D6\u6807\u51C6 Math \u5E38\u91CF");
          return Math[n.property.name];
        }
        const obj = read(n.object, e);
        if (!isData(obj) && typeof obj !== "string")
          fail(n, "\u4E0D\u80FD\u4ECE\u7A7A\u503C\u6216\u6570\u5B57\u4E2D\u8BFB\u53D6\u5B57\u6BB5");
        return field(obj, keyOf(n, e), n);
      }
      case "AssignmentExpression": {
        const target = ref2(n.left, e);
        if (n.operator === "=") return target.set(read(n.right, e));
        const a = target.get(), op = n.operator.slice(0, -1);
        if (short(op, a)) return a;
        const b = read(n.right, e);
        return target.set(
          ["&&", "||", "??"].includes(op) ? b : binary(op, a, b, n)
        );
      }
      case "UpdateExpression": {
        const target = ref2(n.argument, e), was = num(target.get(), n);
        const next = target.set(was + (n.operator === "++" ? 1 : -1));
        return n.prefix ? next : was;
      }
      case "CallExpression":
        return invoke(n, e);
      default:
        fail(n, "\u6B64\u5904\u9700\u8981\u8868\u8FBE\u5F0F");
    }
  }
  function declare(n, e) {
    for (const it of n.declarations) {
      const value3 = it.init ? read(it.init, e) : void 0;
      if (n.kind === "var" && !it.init && own(e.local.values, it.id.name))
        continue;
      bind(e, it.id.name, value3, n.kind, it);
    }
  }
  function block(body, e) {
    spend(program, body.length);
    for (const n of body)
      if (n.type === "FunctionDeclaration")
        e.helpers[n.id.name] = { node: n, env: e };
    for (const n of body) {
      const signal = statement(n, e);
      if (signal) return signal;
    }
  }
  function statement(n, e) {
    spend(n);
    switch (n.type) {
      case "InitializeState": {
        const target = lookup(e, "s")?.values.s;
        if (!isData(target) || Array.isArray(target))
          fail(n, "\u627E\u4E0D\u5230\u72B6\u6001\u5BF9\u8C61 s");
        const fields3 = read(n.value, e);
        for (const key of Object.keys(fields3))
          write(target, key, fields3[key], n);
        return;
      }
      case "BlockStatement":
        return block(n.body, scope(e));
      case "FunctionDeclaration":
      case "EmptyStatement":
        return;
      case "VariableDeclaration":
        declare(n, e);
        return;
      case "ExpressionStatement":
        read(n.expression, e);
        return;
      case "IfStatement":
        if (read(n.test, e)) return statement(n.consequent, e);
        if (n.alternate) return statement(n.alternate, e);
        return;
      case "ReturnStatement":
        return {
          kind: "return",
          value: n.argument ? read(n.argument, e) : void 0
        };
      case "BreakStatement":
        return { kind: "break" };
      case "ContinueStatement":
        return { kind: "continue" };
      case "SwitchStatement": {
        const value3 = read(n.discriminant, e);
        const local = scope(e);
        let idx = -1;
        for (let i2 = 0; i2 < n.cases.length; i2++) {
          if (!n.cases[i2].test) idx = i2;
          else if (read(n.cases[i2].test, e) === value3) {
            idx = i2;
            break;
          }
        }
        if (idx < 0) return;
        for (; idx < n.cases.length; idx++) {
          const out = block(n.cases[idx].consequent, local);
          if (out) return out.kind === "break" ? void 0 : out;
        }
        return;
      }
      case "ForOfStatement": {
        const list2 = read(n.right, e);
        if (!Array.isArray(list2) && typeof list2 !== "string")
          fail(n, "for of \u53EA\u63A5\u53D7\u6570\u7EC4\u6216\u5B57\u7B26\u4E32");
        for (let i2 = 0; i2 < list2.length; i2++) {
          const local = scope(e);
          if (n.left.type === "VariableDeclaration")
            bind(
              local,
              n.left.declarations[0].id.name,
              list2[i2],
              n.left.kind,
              n.left
            );
          else ref2(n.left, e).set(list2[i2]);
          const out = statement(n.body, local);
          if (out?.kind === "break") break;
          if (out?.kind === "return") return out;
        }
        return;
      }
      case "WhileStatement":
      case "DoWhileStatement":
      case "ForStatement": {
        const local = scope(e);
        if (n.init) {
          if (n.init.type === "VariableDeclaration") declare(n.init, local);
          else read(n.init, local);
        }
        let first = n.type === "DoWhileStatement";
        while (first || !n.test || read(n.test, local)) {
          first = false;
          const out = statement(n.body, local);
          if (out?.kind === "break") break;
          if (out?.kind === "return") return out;
          if (n.update) read(n.update, local);
        }
        return;
      }
      default:
        fail(n, "\u4E0D\u652F\u6301\u6B64\u8BED\u53E5");
    }
  }
  const value2 = block(program.body, scope(globalScope, true))?.value;
  return inspect(value2, program);
}
function normalizeInit(ast) {
  const body = ast.body;
  const i2 = body.findIndex((n) => n.type !== "EmptyStatement");
  if (i2 < 0) return;
  const first = body[i2], initial = first.type === "VariableDeclaration" ? first.declarations[0] : null;
  const eq = first.expression;
  const literal2 = initial?.id.name === "s" ? initial.init : eq?.type === "AssignmentExpression" && eq.operator === "=" && eq.left.type === "Identifier" && eq.left.name === "s" ? eq.right : null;
  if (literal2?.type !== "ObjectExpression") return;
  body[i2] = { type: "InitializeState", loc: first.loc, value: literal2 };
  if (initial && first.declarations.length > 1)
    body.splice(i2 + 1, 0, {
      ...first,
      declarations: first.declarations.slice(1)
    });
}
function compileLogic(source, { init = false } = {}) {
  if (typeof source !== "string" || source.length > L.source)
    fail(null, "\u811A\u672C\u5FC5\u987B\u662F " + L.source + " \u5B57\u4EE5\u5185\u7684\u6587\u672C");
  let ast;
  try {
    ast = parse3(source, {
      ecmaVersion: 2022,
      sourceType: "script",
      locations: true,
      allowReturnOutsideFunction: true
    });
  } catch (error) {
    const where = error.loc ? { loc: { start: error.loc } } : null;
    fail(where, "\u65E0\u6CD5\u89E3\u6790\u8BED\u6CD5\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u548C\u6807\u70B9");
  }
  check(ast);
  if (init) normalizeInit(ast);
  return (bindings = {}) => run(ast, bindings);
}

// src/ai/armor.js
var tau = Math.PI * 2;
var ink = "#101727";
var clamp = (n, a, b) => Math.max(a, Math.min(n, b));
var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
var bearing = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
function rect(ctx, color, x, y, w, h) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}
function paintTank(ctx, x, y, size2, color = "#aafa61", angle = 0, hull = angle, roll = 0, kick = 0) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(size2 / 24, size2 / 24);
  ctx.rotate(hull);
  const block = (c, x2, y2, w, h) => rect(ctx, c, x2, y2, w, h);
  for (const y2 of [-10, 5]) {
    block(ink, -10, y2, 19, 5);
    block(ink, -9, y2 - 1, 17, 7);
    block("#333c54", -9, y2, 17, 5);
    block("#66778e", -8, y2, 15, 1);
    for (let i2 = 0; i2 < 6; i2++)
      block("#8c9eb3", -9 + i2 * 3 + Math.floor(roll) % 2, y2 + 1, 1, 3);
    block(color, -8, y2 + 2, 13, 2);
    block("#fff5be", 6, y2 + 1, 2, 2);
    block("#ff7539", -9, y2 + 1, 1, 2);
  }
  block(ink, -11, -6, 21, 12);
  block(color, -10, -5, 19, 10);
  block("#ffffff6b", -10, -5, 18, 1);
  block("#1320316b", -10, 3, 19, 2);
  for (let i2 = -3; i2 < 4; i2 += 2) block("#203748", -9, i2, 4, 1);
  block("#ffedbd", 7, -4, 2, 2);
  block("#ffedbd", 7, 2, 2, 2);
  ctx.rotate(angle - hull);
  ctx.translate(-kick, 0);
  block(ink, 2, -2, 12, 4);
  block("#b7cad1", 4, -1, 9, 2);
  block("#4a5979", 4, 0, 9, 1);
  block(ink, 11, -3, 4, 6);
  block("#657897", 12, -2, 2, 4);
  block("#d6ebec", 12, -2, 2, 1);
  block(ink, -7, -5, 13, 10);
  block(ink, -5, -7, 10, 14);
  block(color, -6, -4, 11, 8);
  block(color, -4, -6, 8, 12);
  block("#ffffffa0", -4, -6, 8, 1);
  block("#ffffff63", -6, -4, 1, 6);
  block("#0c25495e", -4, 3, 8, 3);
  block("#0c25495e", 4, -3, 1, 7);
  block(ink, -4, -3, 6, 6);
  block("#47617a", -3, -2, 4, 4);
  block("#d8f7ff", -3, -2, 3, 1);
  block("#42defb", -3, -1, 1, 2);
  block("#fff7d0", 3, -2, 1, 4);
  ctx.restore();
}
var N = 20;
var M = 9;
var S = 46;
var X = 20;
var Y = 100;
var center = (i2) => ({
  x: X + S * (i2 % N + 0.5),
  y: Y + S * (Math.floor(i2 / N) + 0.5)
});
var cell = (x, y) => clamp(Math.floor((y - Y) / S), 0, M - 1) * N + clamp(Math.floor((x - X) / S), 0, N - 1);
var neighbors = (i2) => [i2 - N, i2 + N, i2 % N ? i2 - 1 : -1, i2 % N < N - 1 ? i2 + 1 : -1].filter(
  (j) => j >= 0 && j < N * M
);
var terrain = {
  city: ["#222646", "#434867", "#73e0ea"],
  night: ["#252441", "#44385f", "#bc9cf6"],
  desert: ["#503841", "#805747", "#ffbe64"],
  forest: ["#1b3937", "#435949", "#9bdf73"],
  ice: ["#214057", "#38627d", "#8dfdff"],
  space: ["#211f40", "#383561", "#aa98ff"],
  sky: ["#263b52", "#445b74", "#9ef9e4"],
  ocean: ["#14324b", "#255670", "#54d9e6"]
};
var hues = ["#ff7270", "#ff9c45", "#e688fa", "#ff737d"];
var aim = (p, a, n) => ({
  x: p.x + Math.cos(a) * n,
  y: p.y + Math.sin(a) * n
});
function createArmor(game, state, rand, sound = () => {
}) {
  const obstacles = new Array(N * M).fill(0);
  const flip = rand() < 0.5;
  function tile(x, y, hp) {
    if (flip) x = N - 1 - x;
    obstacles[y * N + x] = hp;
    obstacles[(M - y - 1) * N + N - 1 - x] = hp;
  }
  for (const [x, y] of [
    [3, 1],
    [3, 2],
    [5, 5],
    [6, 5],
    [7, 2],
    [11, 3],
    [12, 3],
    [15, 2],
    [17, 5],
    [1, 4]
  ])
    tile(x, y, -1);
  for (const [x, y] of [
    [4, 2],
    [6, 2],
    [5, 6],
    [12, 2],
    [14, 2],
    [16, 5],
    [1, 3]
  ])
    tile(x, y, 2);
  for (const [x, y] of [
    [8, 2],
    [18, 3],
    [3, 7],
    [14, 5],
    [11, 4],
    [5, 1]
  ])
    if (rand() < 0.46) tile(x, y, 2);
  for (let y = 0; y < M; y++) obstacles[y * N + 9] = obstacles[y * N + 10] = 0;
  const scoreTypes = game.objects.filter((o) => o.effect === "score");
  const ammo = game.objects.find((o) => o.effect === "harm");
  const bonuses = game.objects.filter(
    (o) => o.effect !== "score" && o.effect !== "harm"
  );
  const hero = {
    ...center(7 * N + 9),
    color: game.hero.color,
    angle: -Math.PI / 2,
    hull: -Math.PI / 2,
    cd: 0,
    roll: 0
  };
  const [floor2, shade3, trim] = terrain[game.theme] || terrain.city;
  const decor = Array.from({ length: N * M }, () => Math.floor(rand() * 1e3));
  const keys = /* @__PURE__ */ new Set(), buffs = {}, pads2 = [9, 1, 18, 8 * N + 1, 8 * N + 18, 6, 13];
  const maxEnemies = clamp(
    2 + Math.floor((scoreTypes[0]?.rate || 3) / 2) + (game.speed >= 4 ? 1 : 0),
    3,
    5
  );
  let enemies = [], shots = [], items = [], sparks = [], mark = null, pressed = false, auto = false, immune = 0;
  let sinceSpawn = 0, spawnIndex = 0, bonusTimer = 2, bonusIndex = 0, elapsed = 0, fireQueued = false;
  function spawn(first = false) {
    const candidates = pads2.map((i3) => center(i3)).filter(
      (p) => distance(p, hero) > 220 && !enemies.some((e) => distance(p, e) < 65)
    );
    if (!candidates.length) return false;
    const i2 = spawnIndex++;
    const point = first ? center(pads2[i2]) : candidates[Math.floor(rand() * candidates.length)];
    const type = scoreTypes[i2 % scoreTypes.length];
    const angle = bearing(point, hero);
    enemies.push({
      ...point,
      angle,
      hull: angle,
      roll: 0,
      color: type?.color || hues[i2 % 4],
      cd: first ? 1.25 + 0.55 * i2 : 1.25,
      drift: i2 % 2 ? 1 : -1,
      id: i2,
      offset: rand() * tau,
      route: 0
    });
    return true;
  }
  for (let i2 = 0; i2 < 3; i2++) spawn(true);
  function wall(x, y, r) {
    if (x - r < X || x + r >= X + N * S || y - r < Y || y + r >= Y + M * S)
      return -2;
    for (const xx of [x - r, x + r])
      for (const yy of [y - r, y + r]) {
        const i2 = cell(xx, yy);
        if (obstacles[i2]) return i2;
      }
    return -1;
  }
  function visible(a, b) {
    const n = Math.ceil(distance(a, b) / 9);
    for (let i2 = 1; i2 < n; i2++) {
      const u = i2 / n;
      if (wall(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, 3) !== -1)
        return false;
    }
    return true;
  }
  function passable(obj, x, y) {
    return wall(x, y, 17) === -1 && (obj === hero || Math.hypot(hero.x - x, hero.y - y) > 38) && !enemies.some((e) => e !== obj && Math.hypot(e.x - x, e.y - y) < 38);
  }
  function moveTo(t, a, v) {
    const prev = { x: t.x, y: t.y }, p = aim(t, a, v);
    if (passable(t, p.x, t.y)) t.x = p.x;
    if (passable(t, t.x, p.y)) t.y = p.y;
    const d = distance(t, prev);
    if (d > 0.01) {
      t.hull = bearing(prev, t);
      t.roll += d * 0.18;
    }
    return d;
  }
  let cachedGoal = -1, field2;
  function directions(target2) {
    const goal = cell(target2.x, target2.y);
    if (cachedGoal === goal) return field2;
    const queue = [goal], levels = Array(N * M).fill(Infinity);
    levels[goal] = 0;
    for (let k = 0; k < queue.length; k++) {
      const at2 = queue[k];
      for (const i2 of neighbors(at2))
        if (!obstacles[i2] && levels[i2] === Infinity) {
          levels[i2] = levels[at2] + 1;
          queue.push(i2);
        }
    }
    cachedGoal = goal;
    return field2 = levels;
  }
  function waypoint(t, target2, levels) {
    const at2 = cell(t.x, t.y);
    if (!levels[at2]) return target2;
    const next = neighbors(at2).find((n) => levels[n] < levels[at2]);
    if (next === void 0) return target2;
    const c = center(at2), dest = center(next);
    if (dest.x === c.x && Math.abs(c.x - t.x) > 4) return c;
    if (dest.y === c.y && Math.abs(c.y - t.y) > 4) return c;
    return dest;
  }
  function burst(p, color, count2) {
    for (let i2 = 0; i2 < count2; i2++) {
      const a = rand() * tau, v = 30 + rand() * 159;
      sparks.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        color: i2 % 3 ? color : "#fff5cb",
        life: 0.18 + rand() * 0.23
      });
    }
  }
  function fire(t) {
    if (t.cd > 0) return;
    const friendly = t === hero;
    const speed = friendly ? 510 : 117 + game.speed * 20;
    shots.push({
      ...aim(t, t.angle, 15),
      vx: speed * Math.cos(t.angle),
      vy: speed * Math.sin(t.angle),
      friendly
    });
    t.cd = friendly ? 0.31 : 2.55 - game.speed * 0.18 + rand() * 0.65;
    t.kick = 0.09;
  }
  function deploy() {
    const o = bonuses[bonusIndex++ % bonuses.length];
    let p;
    for (let j = 0; j < 14; j++) {
      const i2 = Math.floor(rand() * N * M);
      if (obstacles[i2]) continue;
      p = center(i2);
      const d = distance(p, hero);
      if (d > 220 || d < 65 || items.some((b) => distance(p, b) < 60)) continue;
      items.push({ ...p, o, age: 0 });
      break;
    }
    bonusTimer = 4 + 9 / o.rate;
  }
  function collect(item) {
    const { effect: e, value: v } = item.o;
    if (e === "heal") state.damage = Math.max(0, state.damage - v);
    else if (e === "time") state.bonusSeconds = (state.bonusSeconds || 0) + v;
    else if (e === "clear") {
      shots = shots.filter((b) => b.friendly);
      for (const t of enemies) t.cd = Math.max(t.cd, 1.5);
    } else buffs[e] = v;
    burst(item, "#9bf9ed", 10);
    sound("prize");
  }
  function playerStep(dt) {
    const dx = +keys.has("right") - +keys.has("left"), dy = +keys.has("down") - +keys.has("up");
    if (dx || dy) moveTo(hero, Math.atan2(dy, dx), 207 * dt);
    else if (mark) {
      if (distance(hero, mark) < 5) mark = null;
      else {
        const p = waypoint(hero, mark, directions(mark));
        if (moveTo(
          hero,
          bearing(hero, p),
          Math.min(distance(hero, p), dt * 220)
        ) < 0.01 && !pressed)
          mark = null;
      }
    }
    hero.cd -= dt;
    hero.kick = Math.max(0, (hero.kick || 0) - dt);
    const ordered = enemies.slice().sort((a, b) => distance(a, hero) - distance(b, hero));
    const target2 = ordered.find((t) => visible(t, hero)) || ordered[0];
    hero.angle = target2 ? bearing(hero, target2) : hero.hull;
    if ((keys.has("fire") || fireQueued || auto) && hero.cd <= 0) {
      fire(hero);
      fireQueued = false;
    }
  }
  function patrols2(dt) {
    const levels = directions(hero);
    for (const t of enemies) {
      t.angle = bearing(t, hero);
      t.cd -= dt;
      t.kick = Math.max(0, (t.kick || 0) - dt);
      const d = distance(t, hero), look = visible(t, hero);
      let dir = t.angle;
      if (!look) {
        const p = waypoint(t, hero, levels);
        dir = bearing(t, p);
      } else if (d < 122) dir += Math.PI;
      else if (d < 246) dir += 0.5 * Math.PI * t.drift;
      if (moveTo(t, dir, (33 + game.speed * 9) * dt) < dt * 3) {
        t.drift *= -1;
        moveTo(t, dir + Math.PI * 0.5 * t.drift, 34 * dt);
      }
      if (look && d < 445 && t.cd <= 0) fire(t);
    }
  }
  function projectile(b, dt) {
    const tick = b.friendly ? dt : dt * (buffs.freeze > 0 ? 0.4 : 1);
    const count2 = Math.ceil(tick * 550 / 5);
    for (let i2 = 0; i2 < count2; i2++) {
      b.x += b.vx * tick / count2;
      b.y += b.vy * tick / count2;
      const tile2 = wall(b.x, b.y, 3);
      if (tile2 !== -1) {
        if (tile2 >= 0 && obstacles[tile2] > 0) {
          obstacles[tile2]--;
          if (!obstacles[tile2]) cachedGoal = -1;
          burst(b, "#ffab5b", 9);
        } else burst(b, "#80c7ee", 3);
        return false;
      }
      if (b.friendly) {
        const index = enemies.findIndex((t2) => distance(t2, b) <= 21);
        if (index < 0) continue;
        const [t] = enemies.splice(index, 1);
        burst(t, "#ff883e", 20);
        state.score += buffs.double > 0 ? 2 : 1;
        sound("prize");
        return false;
      }
      if (distance(b, hero) < 22) {
        if (immune <= 0 && !(buffs.shield > 0)) {
          state.damage += ammo?.value || 1;
          immune = 1.3;
          burst(hero, "#ff7360", 14);
          sound("hit");
        } else burst(b, "#64ebff", 6);
        return false;
      }
    }
    return true;
  }
  function update(dt) {
    elapsed += dt;
    const boost = game.ramp ? 1 + 0.55 * Math.min(elapsed / game.seconds, 1) : 1;
    immune -= dt;
    for (const e in buffs) buffs[e] -= dt;
    playerStep(dt);
    patrols2(dt * boost * (buffs.freeze > 0 ? 0.45 : 1));
    shots = shots.filter((b) => projectile(b, dt));
    sinceSpawn += dt * boost;
    if (sinceSpawn > 1.65 && enemies.length < maxEnemies && spawn())
      sinceSpawn = 0;
    if (bonuses.length && items.length < 2 && (bonusTimer -= dt) <= 0) deploy();
    items = items.filter((item) => {
      item.age += dt;
      const d = distance(item, hero);
      if (d < (buffs.magnet > 0 ? 125 : 37)) {
        collect(item);
        return false;
      }
      return item.age < 11;
    });
    sparks = sparks.filter((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      return p.life > 0;
    });
  }
  function ground(ctx) {
    const block = (c, x, y, w, h) => rect(ctx, c, x, y, w, h);
    block("#0f172a", X - 9, Y - 10, N * S + 18, M * S + 20);
    block("#6f8f9f", X - 5, Y - 6, N * S + 10, M * S + 11);
    block(ink, X - 4, Y - 4, N * S + 8, M * S + 8);
    block(floor2, X, Y, N * S, M * S);
    for (let i2 = 0; i2 < decor.length; i2++) {
      const x = X + i2 % N * S, y = Y + Math.floor(i2 / N) * S, k = decor[i2];
      if (k % 7 < 3) block("#fff1f10a", x, y, S, S);
      block("#0b132644", x, y, S, 2);
      block("#0b132644", x, y, 2, S);
      if (k % 4 === 3) {
        block("#050e223d", x + 7 + k % 18, y + 18 + k % 7, 9, 3);
        block("#050e223d", x + 4 + k % 18, y + 23 + k % 7, 5, 2);
      }
      if (k % 5 === 1)
        block("#faf4bd28", x + k % 36 + 3, y + k % 34 + 3, 4, 3);
    }
    for (const y of [X - 6, X + S * N + 2]) {
      for (let i2 = 0; i2 < M; i2 += 2) block(trim, y, Y + S * i2 + 12, 4, 22);
    }
    for (const y of [Y - 7, Y + M * S + 2]) {
      for (let i2 = 0; i2 < N; i2 += 3) block(trim, X + i2 * S + 8, y, 30, 4);
    }
    for (const lane of [1, 7]) {
      for (let j = 0; j < 42; j++)
        for (const y of [14, 32])
          block("#d6ebcc19", X + 19 + j * 21, Y + lane * S + y, 10, 3);
    }
    for (let i2 = 0; i2 < N * M; i2++)
      if (obstacles[i2]) {
        const x = X + i2 % N * S, y = Y + Math.floor(i2 / N) * S;
        block("#060d1b77", x + 4, y + 6, S, S);
        block(ink, x, y, S, S);
        if (obstacles[i2] < 0) {
          block("#243347", x + 2, y + 2, 42, 42);
          block("#577083", x + 2, y + 2, 42, 36);
          block("#89a5b2", x + 2, y + 2, 42, 4);
          block("#31475f", x + 6, y + 8, 34, 27);
          block("#485d74", x + 9, y + 11, 28, 21);
          block("#5a7089", x + 9, y + 11, 28, 4);
          for (const r of [10, 33])
            for (const l of [12, 25]) block("#22364e", x + r, y + l, 3, 4);
          block(trim, x + 16, y + 37, 14, 2);
        } else {
          block("#703a2c", x + 2, y + 2, 42, 42);
          block("#bc6e3f", x + 2, y + 2, 42, 36);
          block("#ffbc66", x + 2, y + 2, 42, 4);
          block("#6a3221", x + 7, y + 7, 32, 26);
          block("#96472d", x + 9, y + 10, 28, 21);
          for (let j = 0; j < 6; j++) {
            block("#ea9050", x + 7 + j * 5, y + 7 + j * 4, 6, 6);
            if (obstacles[i2] > 1)
              block("#ffab5c", x + 32 - j * 5, y + 7 + j * 4, 6, 6);
            else block(ink, x + 19 + j % 2 * 5, y + j * 6, 8, 8);
          }
          for (const r of [4, 39]) block("#ffde9b", x + r, y + 32, 3, 3);
        }
      }
  }
  function draw(ctx) {
    ctx.save();
    ground(ctx);
    if (mark) {
      const { x, y } = mark;
      ctx.strokeStyle = "#cdffe3";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, tau);
      ctx.stroke();
      rect(ctx, "#a9ffb1", x - 2, y - 2, 4, 4);
    }
    for (const item of items) {
      const y = item.y + 3 * Math.sin(item.age * 5);
      rect(ctx, ink, item.x - 17, y - 17, 34, 34);
      ctx.strokeStyle = "#affcce";
      ctx.lineWidth = 2;
      ctx.strokeRect(item.x - 18, y - 18, 36, 36);
      paintSprite(ctx, item.o.icon, item.x, y, 29, item.o.color, elapsed);
    }
    for (const t of [...enemies, hero]) {
      const player = t === hero;
      if (player) {
        if (buffs.shield > 0 || immune > 0) {
          ctx.strokeStyle = buffs.shield > 0 ? "#8cfaff" : "#ff9262";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(t.x, t.y, 31, 0, tau);
          ctx.stroke();
        }
        const y = t.y < 137 ? t.y + 32 : t.y - 35;
        rect(ctx, ink, t.x - 11, y - 2, 22, 8);
        rect(ctx, ink, t.x - 7, y + 6, 14, 4);
        rect(ctx, "#bdff79", t.x - 9, y, 18, 4);
        rect(ctx, "#bdff79", t.x - 5, y + 4, 10, 4);
      } else {
        const y = t.y < 134 ? t.y + 27 : t.y - 29;
        rect(ctx, ink, t.x - 11, y - 2, 22, 7);
        rect(ctx, "#ff785e", t.x - 9, y, 18, 3);
      }
      rect(ctx, "#08112485", t.x - 20, t.y - 10, 42, 35);
      paintTank(
        ctx,
        t.x,
        t.y,
        player ? 48 : 42,
        t.color,
        t.angle,
        t.hull,
        t.roll,
        (t.kick || 0) * 20
      );
      if (t.kick > 0) {
        const p = aim(t, t.angle, 30);
        rect(ctx, "#ffd459", p.x - 6, p.y - 6, 12, 12);
        rect(ctx, "#ffffda", p.x - 3, p.y - 3, 6, 6);
      }
    }
    for (const b of shots) {
      const x = Math.round(b.x), y = Math.round(b.y);
      rect(ctx, ink, x - 7, y - 7, 14, 14);
      rect(
        ctx,
        b.friendly ? "#65faff" : ammo?.color || "#ff725d",
        x - 5,
        y - 5,
        10,
        10
      );
      rect(ctx, b.friendly ? "#e5fffd" : "#ffe076", x - 3, y - 3, 6, 6);
    }
    for (const p of sparks) {
      const n = Math.ceil(p.life * 20);
      rect(ctx, p.color, p.x, p.y, n, n);
    }
    let i2 = 0;
    for (const [k, tag] of Object.entries({
      shield: "\u62A4\u76FE",
      double: "\u53CC\u500D",
      freeze: "\u51CF\u901F",
      magnet: "\u5438\u9644"
    })) {
      if (!(buffs[k] > 0)) continue;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 16px sans-serif";
      ctx.fillStyle = "#c5fbfd";
      ctx.fillText(tag + " " + Math.ceil(buffs[k]) + "s", 166 + i2++ * 155, 80);
    }
    ctx.restore();
  }
  function target(x, y) {
    const p = {
      x: clamp(x, X + 19, X + S * N - 20),
      y: clamp(y, Y + 19, Y + S * M - 20)
    };
    const i2 = cell(p.x, p.y);
    if (obstacles[i2]) {
      const free = neighbors(i2).filter((k) => !obstacles[k]);
      if (!free.length) return;
      mark = free.map(center).sort((a, b) => distance(a, hero) - distance(b, hero))[0];
    } else mark = wall(p.x, p.y, 17) === -1 ? p : center(i2);
  }
  function release() {
    keys.clear();
    mark = null;
    auto = false;
    pressed = false;
    fireQueued = false;
  }
  function key(k, down) {
    const name = {
      arrowup: "up",
      w: "up",
      arrowright: "right",
      d: "right",
      arrowdown: "down",
      s: "down",
      arrowleft: "left",
      a: "left",
      " ": "fire",
      enter: "fire"
    }[k.toLowerCase()];
    if (!name) return;
    if (down) {
      keys.add(name);
      mark = null;
      auto = false;
      if (name === "fire") fireQueued = true;
    } else keys.delete(name);
  }
  return {
    draw,
    update,
    key,
    down(x, y) {
      pressed = true;
      auto = true;
      target(x, y);
    },
    move(x, y) {
      if (pressed) target(x, y);
    },
    up() {
      pressed = false;
    },
    release,
    snapshot() {
      return {
        hero: { ...hero },
        enemies: enemies.map((t) => ({ ...t })),
        shots: shots.map((s) => ({ ...s })),
        obstacles: obstacles.slice(),
        items: items.map((i2) => ({ ...i2 })),
        buffs: { ...buffs }
      };
    }
  };
}

// src/ai/art.js
var artSkies = {
  forest: ["#0b384e", "#217d87", "#63c4a3", "#075357"],
  night: ["#110e38", "#37367e", "#a976bc", "#422b78"],
  ocean: ["#137f9b", "#086f9c", "#12417f", "#112151"],
  sky: ["#244388", "#3387bf", "#8bd3db", "#8569bf"],
  space: ["#0a0a29", "#1f1658", "#442271", "#2c165b"],
  desert: ["#3d255e", "#ca596d", "#ffa763", "#b54c47"],
  city: ["#151138", "#3a338b", "#d669ac", "#391860"],
  ice: ["#0c2549", "#0b648b", "#75cacd", "#2c5191"]
};
function paintWorld(ctx, theme, time = 0, seed = 1) {
  const C = ctx, floor2 = Math.floor, sin4 = Math.sin;
  const s = Math.abs(seed | 0);
  let n = s || 113;
  function r(max2) {
    n = Math.imul(n, 1664525) + 1013904223 >>> 0;
    return floor2(n * max2 / 4294967296);
  }
  function rect2(color, x, y, w, h) {
    C.fillStyle = color;
    C.fillRect(floor2(x), floor2(y), w, h);
  }
  function line(color, ...points) {
    C.fillStyle = color;
    C.beginPath();
    C.moveTo(points[0], points[1]);
    for (let i2 = 2; i2 < points.length; i2 += 2)
      C.lineTo(points[i2], points[i2 + 1]);
    C.closePath();
    C.fill();
  }
  function skyGlow(x, y, a, b, color) {
    C.save();
    C.translate(x, y);
    C.scale(a, b);
    const g = C.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    rect2(g, -1, -1, 2, 2);
    C.restore();
  }
  function orb2(x, y, radius, base, light, shade4) {
    for (let i2 = -radius; i2 <= radius; i2++) {
      const d = Math.round(Math.sqrt(radius * radius - i2 * i2));
      if (!d) continue;
      rect2(
        i2 < -radius * 0.7 ? light : i2 > radius * 0.58 ? shade4 : base,
        x - d,
        y + i2,
        2 * d,
        1.5
      );
    }
  }
  function stars(amount, maxY, color) {
    for (let i2 = 0; i2 < amount; i2++) {
      const x = r(320), y = r(maxY);
      if (i2 % 8 === 0) {
        rect2(color, x - 1, y, 3, 1);
        rect2(color, x, y - 1, 1, 3);
        rect2(i2 % 3 ? "#f8fcff" : "#ffedab", x, y, 1, 1);
      } else rect2(color, x, y, 1, 1);
    }
  }
  function hill(base, delta, phase, color, light, step = 4) {
    for (let x = 0; x < 320; x += step) {
      const h = Math.round(
        base + delta * (sin4(x * 0.029 + phase) + 0.35 * sin4(x * 0.054 + 3 * phase) + 0.12 * sin4(x * 0.11))
      );
      rect2(color, x, h, step, 183 - h);
      if (light) rect2(light, x, h, step, 2);
    }
  }
  function cloud(x, y, a, b, c) {
    rect2(c, x, y, 37, 3);
    rect2(b, x + 3, y - 2, 31, 4);
    rect2(b, x + 9, y - 6, 20, 6);
    rect2(b, x + 12, y - 10, 10, 4);
    rect2(a, x + 13, y - 11, 8, 2);
    rect2(a, x + 10, y - 8, 5, 2);
    rect2(a, x + 5, y - 3, 6, 2);
    rect2(a, x + 23, y - 7, 4, 2);
    rect2(a, x - 8, y + 2, 6, 1);
    rect2(c, x + 33, y + 5, 10, 1);
  }
  function fir(x, y, h, color, tip) {
    const d = Math.max(1, Math.round(h / 10));
    rect2(color, x - 1, y - h, 2, h);
    for (let i2 = 0; i2 < 4; i2++) {
      const w = (i2 + 2) * d, top = y - h + i2 * d * 2;
      line(color, x, top, x - w, top + d * 4, x + w, top + d * 4);
      if (tip) rect2(tip, x - w, top + d * 4 - 1, Math.max(2, w - 1), 1);
    }
  }
  function canopy(x, y, w, h, c, l) {
    rect2(c, x, y, w, h);
    for (let i2 = 0; i2 < 4; i2++) {
      const a = x + r(w), b = y + h + r(6) - 2;
      rect2(c, a - 5, b - 6, 9, 8);
      rect2(l, a - 3, b + 1, 4, 2);
    }
  }
  function pines(base, count2, lo, hi, color, tip) {
    for (let i2 = 0; i2 < count2; i2++)
      fir(r(320), base + r(7), lo + r(hi), color, tip);
  }
  function pageEdges(g) {
    for (const reverse of [false, true]) {
      C.save();
      if (reverse) {
        C.translate(320, 0);
        C.scale(-1, 1);
      }
      g(reverse);
      C.restore();
    }
  }
  function blades(x, y, w, c, l) {
    for (let i2 = 0; i2 < w; i2++) {
      const h = 2 + r(7);
      rect2(i2 % 3 ? c : l, x + r(w * 2), y - h, 2, h + 2);
    }
  }
  function shafts(color) {
    for (let i2 = 0; i2 < 7; i2++) {
      const x = 25 + r(340), w = 3 + r(13);
      line(color, x, -1, x + w, -1, x - 24, 146, x - 51, 146);
    }
  }
  function butterflyBird(x, y, color) {
    rect2(color, x - 3, y - 1, 2, 1);
    rect2(color, x - 1, y, 2, 1);
    rect2(color, x + 1, y - 1, 2, 1);
  }
  C.save();
  C.scale(3, 3);
  C.beginPath();
  C.rect(0, 0, 320, 180);
  C.clip();
  const palette = Object.prototype.hasOwnProperty.call(artSkies, theme) ? artSkies[theme] : artSkies.night;
  const sky = C.createLinearGradient(0, 0, 0, 180);
  [0, 0.36, 0.69, 1].forEach((stop, i2) => sky.addColorStop(stop, palette[i2]));
  rect2(sky, 0, 0, 320, 180);
  const sun2 = (s % 2 ? 243 : 75) + r(21) - 10;
  let particles = 20, fleck = "#ffeeb1";
  if (theme === "forest") {
    skyGlow(sun2, 46, 85, 69, "#c7ffb1");
    for (let i2 = 0; i2 < 18; i2++) {
      const x = r(320), y = r(29) - 9;
      rect2("#327a77", x, y, 3 + r(4), 146);
      canopy(x - 11, y, 26, 16, "#246967", "#308b75");
      line(
        "#327a77",
        x + 1,
        y + 59,
        x - 6,
        y + 38,
        x - 7,
        y + 33,
        x + 1,
        y + 48
      );
      line(
        "#327a77",
        x + 3,
        y + 61,
        x + 12,
        y + 45,
        x + 16,
        y + 42,
        x + 3,
        y + 69
      );
      rect2("#57a882", x + 1, y + 27, 1, 58);
    }
    shafts("rgba(220,255,175,.13)");
    hill(119, 9, s % 5, "#206766", "#3d9782");
    pines(152, 26, 24, 38, "#185357", "#27816f");
    hill(146, 9, s % 11, "#0c4147", "#136359");
    pageEdges(() => {
      for (let i2 = 0; i2 < 3; i2++) {
        const x = 5 + i2 * 17 + r(7), w = 16 - i2 * 4;
        rect2("#113d48", x, 0, w, 183);
        rect2("#1a5451", x + w - 3, 0, 3, 162);
        for (let j = 0; j < 8; j++)
          rect2("#22605a", x + r(w), r(162), 1 + r(2), 3 + r(16));
        line("#113d48", x, 77, x + 33, 36, x + 33, 45, x + 2, 96);
        canopy(x - 11, 0, 42, 28 + r(12), "#0f4243", "#287759");
      }
      for (let i2 = 0; i2 < 7; i2++) {
        const x = 2 + r(68), h = 23 + r(52);
        rect2("#16494b", x, 0, 1, h);
        rect2("#418866", x - 1, h - 7, 3, 5);
        rect2("#82ce74", x, h - 2, 2, 3);
      }
      blades(0, 162, 39, "#185755", "#3c9669");
      blades(7, 167, 22, "#0c3940", "#17765c");
    });
    hill(165, 5, 3, "#092c3d", "#2d8753", 3);
    for (let i2 = 0; i2 < 19; i2++) {
      const x = r(320), y = 170 + r(10);
      rect2("#347563", x, y - 4, 1, 5);
      rect2(i2 % 3 ? "#8ed75f" : "#ffbf72", x - 1, y - 5, 3, 2);
    }
    particles = 35;
    fleck = "#e3ff8d";
  } else if (theme === "ocean") {
    skyGlow(135, 0, 235, 94, "#61d9e9");
    for (let i2 = 0; i2 < 43; i2++) rect2("#a0eeef", r(315), r(15), 4 + r(19), 1);
    shafts("rgba(133,240,255,.1)");
    hill(121, 11, s % 7, "#155088", "#1a6791");
    for (let i2 = 0; i2 < 16; i2++) {
      const x = r(320), y = 38 + r(68);
      rect2("#113e77", x, y, 6, 2);
      rect2("#113e77", x + 1, y - 1, 3, 4);
      rect2("#113e77", x + 6, y - 1, 2, 4);
      rect2("#5faabb", x + 1, y - 1, 2, 1);
    }
    hill(153, 8, 4, "#102e64", "#135881");
    pageEdges(() => {
      for (let i2 = 0; i2 < 9; i2++) {
        const x = i2 * 6, y = 102 + r(45) + i2 * 3, w = 7 + r(13);
        rect2("#102455", x, y, w, 180 - y);
        rect2("#25447b", x + 2, y - 4, w - 4, 6);
        rect2("#31739a", x + 4, y - 5, w - 8, 2);
      }
      for (let i2 = 0; i2 < 12; i2++) {
        const x = r(57), y = 161, h = 9 + r(49);
        for (let k = 0; k < h; k += 4) {
          rect2(
            i2 % 2 ? "#167591" : "#1b4d82",
            x + 3 * sin4(k * 0.15 + i2),
            y - k,
            3,
            6
          );
        }
      }
      for (let i2 = 0; i2 < 6; i2++) {
        const x = 3 + r(54), h = 19 + r(29), y = 171 - h;
        const c = i2 % 2 ? "#a34d91" : "#e2718b";
        rect2(c, x, y, 3, h);
        rect2(c, x - 4, y + 6, 12, 3);
        rect2(c, x - 5, y + 2, 3, 6);
        rect2(c, x + 6, y + 3, 3, 6);
        rect2("#ffc994", x, y - 1, 3, 2);
        rect2(c, x + 3, y + 15, 8, 3);
        rect2(c, x + 9, y + 10, 2, 6);
        rect2("#ffc994", x + 9, y + 10, 2, 2);
      }
    });
    hill(168, 5, 0.5, "#101d48", "#485593");
    fleck = "#82efff";
    particles = 25;
  } else if (theme === "sky") {
    skyGlow(sun2, 48, 62, 61, "#ffefb0");
    orb2(sun2, 48, 15, "#fff5ba", "#fffed4", "#ffdc99");
    for (let i2 = 0; i2 < 11; i2++)
      cloud(r(335) - 20, r(78) + 24, "#d5f5ff", "#a9dbf9", "#7eb3e0");
    for (let i2 = 0; i2 < 9; i2++)
      butterflyBird(60 + r(190), 40 + r(56), "#395887");
    hill(130, 11, 1, "#73a2cf", "#83b3df");
    hill(148, 13, s % 8, "#527cb7", "#6d91c4");
    for (let x = 0; x < 340; x += 27)
      cloud(x - 24, 159 + r(19), "#ace3f0", "#84b6df", "#587ac3");
    pageEdges((reverse) => {
      const x = 20 + r(20), y = reverse ? 102 : 131;
      for (let i2 = 0; i2 < 9; i2++) {
        const a = i2 * 5;
        const h = 8 + Math.floor(13 * sin4(i2 * 0.38)) + r(7);
        rect2(i2 % 2 ? "#425189" : "#334878", x + a - 23, y, 5, h);
        rect2("#3c937a", x + a - 23, y - 2, 5, 5);
        rect2("#b0df7d", x + a - 23, y - 3, 5, 2);
      }
      rect2("#eff0c6", x - 5, y - 21, 10, 18);
      rect2("#426293", x - 2, y - 9, 4, 6);
      rect2("#bc647d", x - 7, y - 24, 14, 5);
      rect2("#ef9a76", x - 4, y - 27, 8, 4);
      for (let i2 = 0; i2 < 4; i2++) {
        C.save();
        C.translate(x, y - 18);
        C.rotate(0.42 + Math.PI / 2 * i2);
        rect2("#385879", 0, 0, 1, 14);
        rect2("#fff3d1", 1, 5, 3, 9);
        C.restore();
      }
      rect2("#385879", x - 1, y - 19, 3, 3);
      cloud(x - 2, y + 23, "#d0f7fc", "#a2dbed", "#7fabda");
    });
    fleck = "#e6fcff";
    particles = 13;
  } else if (theme === "space") {
    skyGlow(60, 158, 118, 107, "#7e2aa2");
    skyGlow(283, 53, 103, 93, "#3144b4");
    for (let i2 = 0; i2 < 9; i2++)
      skyGlow(r(320), r(180), 61, 30, i2 % 2 ? "#573080" : "#222870");
    stars(142, 180, "#ada1ff");
    C.save();
    C.translate(sun2, 56);
    C.rotate(-0.32);
    for (let i2 = 0; i2 < 2; i2++) {
      C.save();
      C.scale(1, 0.2);
      C.beginPath();
      C.strokeStyle = i2 ? "#ffd0aa" : "#c185f4";
      C.lineWidth = i2 ? 4 : 8;
      C.arc(0, 0, i2 ? 54 : 47, Math.PI, Math.PI * 2);
      C.stroke();
      C.restore();
    }
    orb2(0, 0, 27, "#b768d0", "#ffbeaf", "#653d9e");
    rect2("#f891c5", -25, -10, 50, 4);
    rect2("#f896c7", -27, -4, 54, 2);
    rect2("#8252c2", -26, 5, 52, 5);
    rect2("#633f9e", -14, 12, 35, 2);
    for (let i2 = 0; i2 < 2; i2++) {
      C.save();
      C.scale(1, 0.2);
      C.beginPath();
      C.strokeStyle = i2 ? "#ffdbb6" : "#f3a5fa";
      C.lineWidth = i2 ? 4 : 9;
      C.arc(0, 0, i2 ? 54 : 47, 0, Math.PI);
      C.stroke();
      C.restore();
    }
    C.restore();
    orb2(320 - sun2, 94, 9, "#4c80d9", "#95eaef", "#483b98");
    for (let i2 = 0; i2 < 21; i2++) {
      const x = r(320), y = 148 + r(40);
      orb2(x, y, r(7) + 2, "#362061", "#664597", "#251449");
    }
    hill(174, 7, s % 24, "#161038", "#52277e");
    fleck = "#e6d8ff";
  } else if (theme === "desert") {
    skyGlow(sun2, 84, 113, 99, "#ffb463");
    orb2(sun2, 83, 27, "#ffdf92", "#fff3af", "#ffc775");
    for (let i2 = 0; i2 < 16; i2++)
      rect2("#f99377", r(320), 53 + r(51), 8 + r(37), 1 + r(2));
    for (let i2 = 0; i2 < 8; i2++)
      butterflyBird(50 + r(184), 39 + r(58), "#763862");
    for (let i2 = 0; i2 < 12; i2++) {
      const x = r(320), h = r(31), w = 7 + r(24);
      rect2("#b95463", x, 109 - h, w, 39 + h);
      rect2("#d66f60", x + 1, 109 - h, 4, 21 + h);
      rect2("#913963", x - 3, 116 - h, 4, 27 + h);
      rect2("#b95463", x + w, 123 - h, 5, 24 + h);
    }
    hill(127, 9, s % 7, "#9a4063", "#ec8861");
    hill(144, 9, 1, "#622c52", "#bf5751");
    pageEdges(() => {
      for (let i2 = 0; i2 < 5; i2++) {
        const x = r(49), h = 21 + r(35), y = 165 - h;
        rect2("#352749", x, y, 5, h + 4);
        rect2("#734254", x, y, 1, h - 5);
        rect2("#352749", x + 1, y - 1, 3, 2);
        rect2("#352749", x - 6, y + 14, 9, 4);
        rect2("#352749", x - 6, y + 7, 4, 8);
        rect2("#352749", x + 4, y + 22, 8, 4);
        rect2("#352749", x + 9, y + 10, 3, 12);
      }
    });
    hill(164, 6, 1, "#351e41", "#eb6a48", 3);
    fleck = "#ffe09a";
  } else if (theme === "city") {
    skyGlow(sun2, 61, 96, 83, "#b04eb1");
    stars(65, 104, "#b5bdff");
    orb2(sun2, 54, 21, "#ffadbf", "#ffd8bb", "#de65a8");
    for (let i2 = 0; i2 < 4; i2++)
      rect2("#b264a4", sun2 - 20, 57 + i2 * 4, 40, 1 + i2 * 0.42);
    for (let j = 0; j < 3; j++) {
      const base = ["#564388", "#322c68", "#1d204b"][j];
      for (let x = -8; x < 320; ) {
        const y = 71 + j * 21 + r(44), w = 10 + j * 5 + r(16);
        rect2(base, x, y, w, 181 - y);
        rect2(base, x + 4, y - 6, w - 8, 6);
        rect2(j ? "#8661bb" : "#af79bd", x, y, 2, 180 - y);
        if (r(3) === 0) {
          rect2(base, x + 4, y - 18, 1, 18);
          rect2("#ff7795", x + 4, y - 20, 1, 2);
        }
        for (let k = 0; k < 9; k++) {
          const a = x + 3 + r(Math.floor((w - 6) / 4)) * 4, b = y + 4 + r(14) * 4;
          rect2(k % 3 ? "#6272ba" : "#f598b4", a, b, 2 + r(2), 2);
        }
        x += w + r(3) - 1;
      }
    }
    pageEdges((reverse) => {
      const x = r(8), y = reverse ? 64 : 45;
      rect2("#1a1641", 0, y, 31, 180 - y);
      rect2("#252358", 0, y + 2, 25, 150);
      rect2("#5ad3ff", 26, y, 2, 162);
      rect2("#2b2250", x + 10, y - 22, 7, 22);
      rect2("#fd92bb", 31, y + 11, 8, 38);
      rect2("#922765", 32, y + 12, 6, 36);
      for (let i2 = 0; i2 < 4; i2++) {
        rect2("#ffd2fa", 33, y + 15 + i2 * 8, 4, 2);
        rect2("#ffd2fa", 34, y + 17 + i2 * 8, 2, 3);
      }
      for (let i2 = 0; i2 < 13; i2++)
        rect2(i2 % 4 ? "#443388" : "#7178dc", 2, y + 4 + i2 * 9, 19, 4);
    });
    for (let i2 = 0; i2 < 2; i2++) {
      C.beginPath();
      C.moveTo(0, 28 + i2 * 9);
      C.quadraticCurveTo(150, 75 + i2 * 8, 320, 5 + i2 * 6);
      C.lineWidth = 0.8;
      C.strokeStyle = "#231948";
      C.stroke();
    }
    rect2("#151334", 0, 166, 320, 14);
    rect2("#673f89", 0, 165, 320, 2);
    for (let x = 0; x < 320; x += 20) rect2("#f065bd", x, 170, 8, 1);
    fleck = "#80efff";
    particles = 12;
  } else if (theme === "ice") {
    stars(77, 107, "#b5ebff");
    for (let i2 = 0; i2 < 80; i2++) {
      const y = 45 + 17 * sin4(0.13 * i2 + s % 5) + 4 * sin4(0.3 * i2), h = 31 + 11 * sin4(0.3 * i2);
      rect2("rgba(82,243,193,.15)", i2 * 4, y - h, 4, h);
      rect2("rgba(112,255,182,.25)", i2 * 4, y - 7, 4, 7);
    }
    for (let i2 = 0; i2 < 7; i2++) {
      const x = i2 * 52 + r(21), y = 63 + r(37);
      line("#4c84a8", x - 72, 160, x, y, x + 58, 160);
      line("#236198", x, y, x + 56, 160, x - 7, 160);
      line(
        "#ace3f0",
        x,
        y,
        x - 21,
        y + 28,
        x - 5,
        y + 17,
        x + 2,
        y + 21,
        x + 8,
        y + 16,
        x + 15,
        y + 25
      );
    }
    hill(128, 6, s % 3, "#286290", "#87d4e8");
    pines(151, 38, 8, 22, "#123f74", "#75c2dc");
    hill(151, 6, 2, "#204479", "#96e5f7");
    pageEdges(() => {
      for (let i2 = 0; i2 < 12; i2++) {
        const x = r(52), y = 105 + r(56), w = 3 + r(6);
        line(
          "#319ed1",
          x,
          y,
          x + w,
          y + 11,
          x + w,
          172,
          x - w,
          172,
          x - w,
          y + 10
        );
        line("#1d498a", x, y, x + w, y + 11, x + w, 172, x, 172);
        line("#a5e7fc", x, y, x - w, y + 10, x, y + 15, x + w, y + 11);
      }
    });
    hill(170, 5, s % 8, "#244176", "#63b8e6");
    particles = 41;
    fleck = "#efffff";
  } else {
    stars(116, 114, "#9d9bff");
    skyGlow(sun2, 53, 57, 58, "#b594e4");
    orb2(sun2, 53, 18, "#fff4c3", "#fff8e9", "#ffd8ac");
    orb2(sun2 + 6, 48, 15, "#5d529d", "#50458b", "#695497");
    hill(95, 9, s % 13, "#5e528f");
    hill(113, 12, 2, "#333683", "#735eaa");
    pines(132, 42, 11, 31, "#22295b");
    const x = 320 - sun2;
    rect2("#222550", x - 5, 76, 10, 55);
    for (let j = 0; j < 3; j++) {
      const y = 77 + 14 * j;
      line("#1c2253", x, y - 10, x - 19 - j * 2, y, x + 19 + j * 2, y);
      rect2("#201d45", x - 10 - j, y, 20 + 2 * j, 13);
      for (let i2 = -1; i2 <= 1; i2++) rect2("#ffa297", x - 1 + i2 * 5, y + 3, 2, 5);
    }
    rect2("#141943", x, 59, 1, 13);
    rect2("#ffe8bf", x, 59, 1, 2);
    rect2("#32346a", 0, 130, 320, 50);
    for (let i2 = 0; i2 < 37; i2++)
      rect2("#73649b", r(320), 130 + r(50), r(18) + 4, 1);
    for (let i2 = 0; i2 < 18; i2++) {
      const w = r(22) + 5;
      rect2(
        i2 < 8 ? "#f1c9ca" : "#bd97b7",
        sun2 - w / 2 + r(17) - 9,
        131 + i2 * 2,
        w,
        1
      );
    }
    pageEdges(() => {
      for (let i2 = 0; i2 < 7; i2++)
        fir(r(40), 170, 42 + r(52), "#0c1137", "#332765");
    });
    hill(172, 4, 1, "#10123c", "#39366b");
    fleck = "#ffba98";
  }
  const shade3 = C.createLinearGradient(0, 0, 0, 180);
  shade3.addColorStop(0, "rgba(5,8,28,.57)");
  shade3.addColorStop(0.26, "rgba(6,9,33,.14)");
  shade3.addColorStop(
    0.64,
    theme === "sky" ? "rgba(7,15,48,.36)" : "rgba(6,9,36,.22)"
  );
  shade3.addColorStop(1, "rgba(5,8,30,.2)");
  rect2(shade3, 0, 0, 320, 180);
  for (let i2 = 0; i2 < particles; i2++) {
    const x = r(320) + sin4(i2 * 0.81 + time * 0.53) * 3.2;
    const y = (r(180) + time * (theme === "ice" ? 3 : -1.5) * (1 + r(3)) % 180 + 180) % 180;
    C.globalAlpha = 0.48 + 0.28 * sin4(i2 * 0.6 + time * 1.5);
    rect2(fleck, x, y, 1, 1);
    if (i2 % 7 === 0) {
      C.globalAlpha = 0.12;
      rect2(fleck, x - 1, y - 1, 3, 3);
    }
  }
  C.restore();
}
var artInk = {
  cat: [
    "#ffa441",
    "..b.......b.. .bhb.....bhb. .bpbhhhhbbpb. .bbbbsbsbbbb. .bbbbbbbbbbb. bbwwbbbbbwwbb bbwewbbbwewbb bbwkwbbbwkwbb bbppwwwwwppbb .bbwwkpkwwbb. ..sbbbwwbbbs. ..bbrRRRrbbs. ..bwwsbbswwb."
  ],
  rabbit: [
    "#fff4dc",
    "..hh.....hh.. .hbbh...hbbh. .hppb...hppb. .hppb...hppb. .hpps...spps. ..bhhhhhhhb.. .hbbbbbbbbbb. hbbbbbbbbbbbb hbbebbbbbebbb bbbkbbpbbkbbb bppbbkwkbbppb .bbwwwwwwwbb. ..ssrrrrrss.. .hbbwwwwwbbbs"
  ],
  fox: [
    "#f57538",
    "h...........h hb.........bh hkb.......bkh hkkbhhhhhbkks hbbsbbbbbsbbs hbbbbbbbbbbbs .bbbwwwbbbbs. .bbebbbbbebb. wwwkbbbbbkwww .wwwbwwwbwww. ..wwwkkkwww.. ...swwkwws... ....sbbbs...."
  ],
  robot: [
    "#6fbbfc",
    "......y....... .....yyy...... ......s....... ..hhhhhhhhh... .hbbbbbbbbbb.. .bkkkkkkkkks.. sbkkaakkkaaks. sbkkaakkkaaks. .bkkkkaaakks.. .hbbbbbbbbbs.. ..ssbsssbss... .bhbbyyybbsb.. .ssbbsssbbss.."
  ],
  knight: [
    "#a3cbef",
    "......rrRrr.. .....rRrr..r. ...hhhhhhh... ..hwwbbbbbb.. .hhwbbbbbbbs. .bbbbbbbbbbb. .sskkkkkkkss. .sbkkykkykbs. .bbkkkkkkkbb. .bsbsbsbsbsb. ..sbsbsbsbs.. rrrrRSSSRrrr. ..hbbbbbbbs.. ..ssbbbbbss.."
  ],
  wizard: [
    "#af74ff",
    "........hh.... ......hhbs.... .....hhbb..... ....hbybbb.... ...hbbbybbb... ..hbbhbbbbbs.. .yyyoyyyyyyy.. hhbbbbbbbbbbbs ..skkkkkkks... ..wkkykykkw... ..wwkkpkkww... .bbwwwwwwwbb.. .bsbwwwwwbsb.. .ssbbwwwbbss.."
  ],
  ship: [
    "#66d3ff",
    "......w...... .....whb..... .....whs..... ....whhhb.... ....hbkbs.... .h..bkakb..h. .h.hkaakkb.h. .bhhkaaakbbs. hbbbskaksbbbs hbbrbbbbbrbbs brrbbwwwbbrrs rssssbbbssssr .yoy..o..yoy. ..r...y...r.."
  ],
  dragon: [
    "#76d56f",
    "..y.......y.. ..oyo...oyo.. .hhhbhyhbhhb. .hbbbhhhbbbs. bhbbbbbbbbbbs .hwebbbbbews. .bwkbbbbbkws. .bbbhhhhhbbs. ..bhbbbbbbs.. .hhbbkbbkbbb. ..bbbbbbbbbs. .bswkkkkkwsb. .bbyyyyyyybb. ..syyoooyys.."
  ],
  bee: [
    "#ffcb31",
    "....k...k.... .ww..k.k..ww. waaw..k..waaw waaaahhhaaaaw .wwhbbbbbhww. ..hbbbbbbbh.. ..hbebbbebs.. ..bbkbbbkbb.. ..bpbbkkbpb.. ..kkkkkkkkk.. ...bbbbbbb... ...kkkkkkk... ....sbbbs.... ......k......"
  ],
  fish: [
    "#ff9356",
    "......bbb.... .....hbbbs... ....hhhhhb... h..hbwwbbbh.. bhhbbwwbbbww. bbbbswwbbbewb bbbbswwbbbkwb bsssswwbbbbbb ss.sswwbbbbbs s...sswwbbbs. .....sbbsbs.. ......sbs...."
  ],
  bird: [
    "#6dc9ff",
    "......h...... ....hhhb.h... ...hhbbbb.... ..hbbbbbwwb.. ..hbbbbwekw.. .hbbshbwkkwoo hbbhhbsbwwyyy .bbhbswwww... .bsbswwwww... ..ssbwwwws... ..s.sbbbs.... .s..o..o....."
  ],
  car: [
    "#ff6166",
    "...hhhhhhh... ..hbbbbbbbbb. ..bwaaababs.. .bwaaaabaabs. .bwwaaabwwbs. hhhhhhhhhhhhb bhbbbbbbbbbbb byybbyyybbyyb bsssbkkkbsssb ksssbbbbbsssk kkkkssssskkkk kbbk.....kbbk kkkk.....kkkk"
  ],
  basket: [
    "#e69b54",
    "....hhhhh.... ...hb...bh... ..hb.....bh.. .hb.......bh. .s.........s. hhhhhhhhhhhhh bbbbbbbbbbbbb .sbsbsbsbsbs. .bhhbhbhbhbs. .sbbbsbbbsbs. ..sbsbsbsbs.. ..bbbbbbbbs.. ...sssssss..."
  ],
  ghost: [
    "#d2b1fb",
    "....hhhhh.... ..hhwwbbbbh.. .hhwbbbbbbbh. .hwbbbbbbbbs. hhbbbbbbbbbbs hbbebbbbbebbs hbbkbbbbbkbbs bppbbbbbbbppb bbbbkkkkkbbbs bbbbbpppbbbbs bbbbsbbbsbbbs bbbs.bbs.sbss bs...bs....ss"
  ],
  slime: [
    "#70ef96",
    "......h...... .....hhb..... ....hhbbb.... ...hhbbbbb... ..hwwhbbbbb.. .hwwbbbbbbbs. .hhbbbbbbbbs. hbbebbbbbebbs hbbkbbbbbkbbs hppbbkkkbbpps bbbbbbbbbbbbs .sssssssssss."
  ],
  bat: [
    "#9678df",
    "h.............h hb..b.....b..bh hhb.bh...hb.bhs hbbbhhhhhhhbbbs bbsbbbbbbbbbsbb bbkbbrkbbkrbbkb bkkbbkkbbkkbbkk b..sbbkkkkbbs.b ...ssbwkkwbss.. ....ssbppbss... .....ssbbss.... ......ssss....."
  ],
  star: [
    "#ffcf32",
    "......w...... .....whb..... .....whb..... ....whhbb.... hhhhhhhbbbbbb whhhbbbbbbbbs .hhbbbbbbbbs. ..hbbbbbbbs.. ...hbbbbbbs.. ..hhbbbsbbs.. ..hbbbsbbbs.. ..hbbs.sbss.. .hbs.....sss."
  ],
  coin: [
    "#ffc532",
    "....hhh.... ..hwwhhbb.. .hwhbbbbbs. .hhbsssbbs. hhbssyssbbs hbbswhbsbbs hbbswhbsbbs hbbswhbsbbs hbbsbbbsbbs .bbssssbbs. .sbbbbbbss. ..ssbbbss.. ....sss...."
  ],
  gem: [
    "#51dae9",
    "...hhhhhhh... ..wwhbbbhhb.. .whhbbbbbhbb. whhwwwwwwhbbb .hbhhbbbhbsb. .bbshbbbhbss. ..bbsbbhbss.. ...bbhbhss... ....bshss.... .....shs..... ......s......"
  ],
  apple: [
    "#f84659",
    "......k..gggg ......k.gggg. ......k.gg... ..hhh.k.hhh.. .hhhhbbbbbbb. hwwhbbbbbbbbs hwwbbbbbbbbbs hhbbbbbbbbbbs hbbbbbbbbbbbs bbbbbbbbbbbbs .bbbbbbbbbbss .sbbbbbbbbss. ..sbbbsbbss.. ...sss.sss..."
  ],
  heart: [
    "#fb4967",
    "..hhh...hhh.. .hwhhb.hhhbb. hwwhhbhhbbbbs hwhhbbbbbbbbs hhbbbbbbbbbbs hbbbbbbbbbbbs .bbbbbbbbbbss .sbbbbbbbbss. ..sbbbbbbss.. ...sbbbbss... ....sbbss.... .....sss....."
  ],
  flower: [
    "#ff9bca",
    ".....hhh..... ....hhwwb.... ....hbhbs.... .hhhbbbbbhhh. hhbbbyyybbbbs hbbbywwyybbbs hbbbyyyyobbbs .sbbbyoobbbb. .hhbbbbbbbbs. .hbbbsbbsbbs. ..sbs.gg.ss.. ......gg.gg.. ...gg.gggg... ....gggg....."
  ],
  moon: [
    "#ffe478",
    ".....hhhhh.. ...hwwhhh... ..hwhhhb.... .hwhhb...... .hhhb....... hhhhb....... hhhbb....... hbbbs....... hbbbs.....h. .bbbs....hb. .sbbbsbbhbb. ..sbbbbbbbs. ...ssbbbss.. .....sss...."
  ],
  crystal: [
    "#bd86ff",
    "......w...... .....whb..... ....whhbs.... ...whhhbss... ...whbbhss... ...whbbhss... b..whbbhss..h hb.whbbhss.hb hhbwhbbhsshbb bhhwhbbhsshbs bbhwwbbhshbbs .sbbwbhbbhbs. .ssbsbhbbss.. ..ssssssss..."
  ],
  bomb: [
    "#4a476e",
    ".........y..y ..........oy. ......kkkooyo .....bbbb.oo. .....ssss...y ...hhhbbbb... ..hwwbbbbbs.. .hwwbbbbbbbs. .hwbbbbbbbss. .hbbbbbbbbss. .bbbbbbbbbss. ..sbbbbbbss.. ...sssssss..."
  ],
  rock: [
    "#a38caa",
    "...hhhhhh.... ..hwwhhhhb... .hhhhbbhbbb.. .hhbbbsbbbbh. hhbbbsbbhhbbh hbbbsbbbhbbbs bbbbsbbbbbbbs bssbsbbbbbsss .bsbbbbbssbs. .bbbbbbssbss. ..ssbbbbbss.. ....sssss...."
  ],
  fire: [
    "#f34326",
    "......h...... .....hb...... .....hbb..... ....hbbbs..b. .h.hbbbbbs.b. .hbhbbbbbbhbs .hbbbbbybbbbs hbbbbbyybbbbs hbbbbywyybbbs bbbbywwwyybbs .bbywwwwwybs. .ssbywwwybss. ...ssyyyss..."
  ],
  bolt: [
    "#ffce26",
    ".....hhhhhh.. ....hwwhbb... ....hwhbb.... ...hwhbb..... ..hwhbb...... ..hhhhhhhhhh. .hhhbbbbbbss. .sssssbbbs... ....shbbs.... ...shbbs..... ...shbs...... ..shbs....... ..sbs........ .ss.........."
  ],
  shield: [
    "#5b8aee",
    "......w...... ...wwwhhhh... wwwhhhhhhhhhs whbbsbhsssbbs whbbhwhbbbbss whhhwwwhhhbss whbbhwhbbbsss .hbbhwhbbbss. .hhbbbbbbsss. ..hhbbbbbss.. ...hhbbbss... ....hhbss.... .....hss....."
  ],
  key: [
    "#ffcd36",
    ".......hhhhh. ......hwwwbbb .....hwh..hbs .....hh...hbs .....hhb..bbs .....hhbbbbbs ....hhbsssss. ...hhbs...... ..hhbs....... .hhbsss...... hhbs.hb...... hbbbs........ .ssbs........"
  ],
  box: [
    "#ffb238",
    ".....rr..... .rrr.rr.rrr. .rrrRrrRrrr. ..rRRrrRRr.. hhhhhrrhhhhh bbbbbrrbbbbb sssssRRsssss .hbbbrrbbbs. .hbbhrrbhbs. .hbbbrrbbbs. .hbbbrrbbbs. .ssssRRssss."
  ],
  carrot: [
    "#ff9637",
    ".........gg.. ......g..gg.g ......gg.gggg ....hhgggggg. ...hwwhbbgggg ...hwhbbbs... ..hhbbsbbs... ..hbbbhbs.... .hhssbbs..... .hbbbbb...... .hbbss....... hbbs......... hbs.......... bs..........."
  ],
  drop: [
    "#43ccff",
    ".....h..... .....hb.... ....hhb.... ...hhbbb... ...hhbbbs.. ..hhbbbbbs. .hwwbbbbbs. hhwhbbbbbbs hwwbbbbbbbs hbbbbbbbhbs .bbbbbbhss. ..sbbbbss.. ...sssss..."
  ],
  ball: [
    "#fc9344",
    "....hhhbb.... ..hwkbbkbbs.. .hhkbbbkbbbs. .hkkbbbkbbks. hhbkbbbkbkbbs hbbbkbbkkbbbs kkkkkkkkkkkkk bbbbkkbkbbbbs bbbkbkbkbbbbs .bkbbbkkbbbs. .skbbbbkbbss. ..ssbbbksss.. ....sssss...."
  ],
  mushroom: [
    "#ff5b4b",
    "....hhhhh.... ..hhwwbbbbb.. .hhwwwbbbbbb. .hhwwbbbbwwb. hhbbbbbbwwwwb hbwwbbbbwwwbs hwwwbbbbbbbbs bwwbbwwwbbbbs .sssssssssss. ...wwwwwww... ...wkwwwkw... ...wwwwwww... ....yyyyy...."
  ],
  tree: [
    "#65c351",
    ".....hhh..... ....hhhbb.... ...hwwhbbb... ..hhhhhbbbs.. .hhbbbhbbbbb. ...hhhhhbs... ..hhhhbbbbs.. .hhhbbbbbbbs. hbbbhhhhhbbbs ..hhhbbbbbbs. .hhbbbbbbbbbs hbbbbbbsbbbbs .sssssosssss. .....ooo....."
  ]
};
var artGlyphs = /* @__PURE__ */ Object.create(null);
for (const icon of Object.keys(artInk)) {
  const rows = artInk[icon][1].split(" ");
  const w = rows[0].length + 2, h = rows.length + 2, inks = {};
  const dots = Array.from({ length: h }, () => Array(w).fill("."));
  for (let y = 0; y < h - 2; y++)
    for (let x = 0; x < w - 2; x++) {
      const c = rows[y][x];
      if (c === ".") continue;
      dots[y + 1][x + 1] = c;
      for (const d of [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1]
      ]) {
        const p = dots[y + 1 + d[1]], i2 = x + 1 + d[0];
        if (p[i2] === ".") p[i2] = "k";
      }
    }
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      const start = x, c = dots[y][x++];
      while (x < w && dots[y][x] === c) x++;
      if (c !== ".") {
        if (!inks[c]) inks[c] = [];
        inks[c].push(start, y, x - start);
      }
    }
  }
  artGlyphs[icon] = { w, h, inks };
}
function artTone(base, target, amount) {
  const rgb = parseInt(base.slice(1), 16);
  return "rgb(" + [16, 8, 0].map(
    (shift) => Math.round(
      (rgb >> shift & 255) * (1 - amount) + (target >> shift & 255) * amount
    )
  ).join(",") + ")";
}
function paintSprite(ctx, icon, x, y, size2, color, time = 0) {
  if (icon === "tank") return paintTank(ctx, x, y, size2, color || "#a4da62", 0);
  if (!artGlyphs[icon]) icon = "gem";
  const { inks, w, h } = artGlyphs[icon];
  let main = /^#[0-9a-f]{6}$/i.test(color) ? color : artInk[icon][0];
  const rgb = parseInt(main.slice(1), 16);
  if ((rgb >> 16) * 0.3 + (rgb >> 8 & 255) * 0.6 + (rgb & 255) * 0.1 < 76)
    main = artTone(main, 10458590, 0.4);
  const blink = time * 10 % 41 > 39;
  const shade3 = {
    k: "#13142e",
    b: main,
    h: artTone(main, 16776163, 0.51),
    s: artTone(main, 2564182, 0.48),
    e: blink ? main : "#151732",
    w: "#fffef5",
    R: "#ac2151",
    r: "#ff4255",
    p: "#ff95a5",
    o: "#c97630",
    y: "#ffe976",
    a: "#8cf7ff",
    g: "#5bcc62",
    S: "#494564"
  };
  const step = size2 / Math.max(w, h);
  const matrix = typeof ctx.getTransform === "function" ? ctx.getTransform() : null;
  const snap = matrix && !matrix.b && !matrix.c && matrix.a > 0 && matrix.d > 0;
  const ax = snap ? matrix.a : 1, ay = snap ? matrix.d : 1;
  const ox = snap ? matrix.e : 0, oy = snap ? matrix.f : 0;
  const left = x - w * step / 2, top = y - h * step / 2;
  const prev = ctx.fillStyle;
  const xs = [], ys = [];
  for (let i2 = 0; i2 <= w; i2++)
    xs.push((Math.round((left + i2 * step) * ax + ox) - ox) / ax);
  for (let i2 = 0; i2 <= h; i2++)
    ys.push((Math.round((top + i2 * step) * ay + oy) - oy) / ay);
  for (const ink6 in inks) {
    ctx.fillStyle = shade3[ink6];
    const runs2 = inks[ink6];
    for (let i2 = 0; i2 < runs2.length; i2 += 3) {
      const u = runs2[i2], v = runs2[i2 + 1];
      ctx.fillRect(
        xs[u],
        ys[v],
        xs[u + runs2[i2 + 2]] - xs[u],
        ys[v + 1] - ys[v]
      );
    }
  }
  ctx.fillStyle = prev;
}

// src/core/rules.mjs
var bounds = { seconds: [10, 180], goal: [1, 36], hits: [1, 9] };
var fields = Object.keys(bounds);
var count = "([0-9\u96F6\u3007\u4E00\u4E8C\u4E24\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341\u767E]+)";
var patterns = {
  seconds: new RegExp(count + "\u79D2", "gu"),
  goal: new RegExp(
    "(?:\u6536\u96C6|\u91C7\u96C6|\u96C6\u9F50|\u62FE\u53D6|\u62FF\u5230|\u76EE\u6807|\u6837\u672C\u6570|\u6807\u672C\u6570)(?:\u5230|\u4E3A|\u8981|\u6570\u91CF|\u6539\u4E3A|\u6539\u6210|\u8C03\u5230|\u8BBE\u4E3A|\u662F)*" + count + "(?:\u4EFD|\u4E2A|\u9897|\u682A|\u679A|\u4EF6|\u6837\u672C|\u6807\u672C|\u661F|\u8D1D\u58F3)",
    "gu"
  ),
  hits: new RegExp(
    "(?:\u78B0\u649E|\u649E\u5230|\u649E\u4E0A|\u649E\u51FB|\u649E|\u78B0\u5230|\u5931\u8BEF|\u53D7\u4F24|\u751F\u547D\u503C|\u751F\u547D|\u5141\u8BB8)(?:\u6B21\u6570|\u4E0A\u9650|\u6539\u6210|\u6539\u4E3A|\u5230|\u4E3A|\u662F|\u6700\u591A|\u5141\u8BB8)*" + count + "(?:\u6B21|\u6761|\u70B9)",
    "gu"
  )
};

// src/ai/questSpec.mjs
var classes = {
  knight: "\u5251\u58EB",
  archer: "\u5F13\u7BAD\u624B",
  mage: "\u6CD5\u5E08",
  diver: "\u6F5C\u6C34\u5458"
};
var foes = {
  slime: "\u53F2\u83B1\u59C6",
  shark: "\u9CA8\u9C7C",
  crab: "\u8783\u87F9",
  bat: "\u8759\u8760",
  ghost: "\u5E7D\u7075",
  dragon: "\u98DE\u9F99"
};
var relics = {
  crystal: "\u6708\u6676",
  pearl: "\u73CD\u73E0",
  gem: "\u5B9D\u77F3",
  coin: "\u91D1\u5E01",
  star: "\u661F\u661F",
  apple: "\u82F9\u679C",
  flower: "\u82B1\u6735",
  key: "\u94A5\u5319",
  snowflake: "\u96EA\u82B1",
  heart: "\u7231\u5FC3",
  shell: "\u8D1D\u58F3"
};
function counter(item) {
  if (/碎片/.test(item?.name)) return "\u7247";
  return {
    snowflake: "\u7247",
    key: "\u628A",
    apple: "\u4E2A",
    heart: "\u9897",
    shell: "\u679A",
    flower: /花瓣/.test(item?.name) ? "\u7247" : "\u6735",
    coin: "\u679A"
  }[item?.icon] || "\u9897";
}
function questControls(g) {
  const action = { archer: "\u5C04\u7BAD", mage: "\u65BD\u6CD5", diver: "\u53D1\u5C04\u9C7C\u53C9", knight: "\u6325\u5251" }[g.hero.icon] || "\u653B\u51FB";
  return g.peaceful ? "\u65B9\u5411\u952E\u79FB\u52A8 \xB7 E \u524D\u5F80\u76EE\u6807 \xB7 M \u5730\u56FE \xB7 K \u95EA\u907F" : "\u65B9\u5411\u952E\u79FB\u52A8 \xB7 E \u4EFB\u52A1 \xB7 J " + action + " \xB7 K \u95EA\u907F \xB7 Q \u559D\u836F \xB7 M \u5730\u56FE";
}

// src/ai/spec.mjs
var modes = {
  roam: ["\u81EA\u7531\u63A2\u7D22", "\u62D6\u52A8\u6216\u6309\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u9760\u8FD1\u76EE\u6807\u5F97\u5206"],
  catch: ["\u63A5\u53D6\u6311\u6218", "\u5DE6\u53F3\u6ED1\u52A8\u6216\u6309 \u2190 \u2192 \u63A5\u4F4F\u843D\u4E0B\u7684\u7269\u54C1"],
  tap: ["\u9650\u65F6\u70B9\u9009", "\u70B9\u51FB\u76EE\u6807\uFF0C\u6216\u7528\u65B9\u5411\u952E\u7784\u51C6\u3001\u56DE\u8F66\u70B9\u9009"],
  fly: ["\u98DE\u884C\u7A7F\u8D8A", "\u6309\u4F4F\u5C4F\u5E55\u6216\u7A7A\u683C\u4E0A\u5347\uFF0C\u677E\u5F00\u4E0B\u964D"],
  shoot: ["\u5F39\u5E55\u5C04\u51FB", "\u62D6\u52A8\u6216\u6309\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u5411\u4E0A\u81EA\u52A8\u5F00\u706B"],
  survive: ["\u6781\u9650\u751F\u5B58", "\u62D6\u52A8\u6216\u6309\u65B9\u5411\u952E\uFF0C\u8EB2\u5F00\u5371\u9669\u76F4\u5230\u65F6\u95F4\u7ED3\u675F"],
  match: ["\u8FDE\u9501\u4E09\u6D88", "\u4EA4\u6362\u76F8\u90BB\u56FE\u5757\uFF0C\u6A2A\u7AD6\u8FDE\u6210\u4E09\u4E2A\u6D88\u9664"],
  pairs: ["\u8BB0\u5FC6\u7FFB\u724C", "\u70B9\u5F00\u76F8\u540C\u7684\u4E24\u5F20\u724C\uFF0C\u5B8C\u6210\u914D\u5BF9"],
  snake: ["\u8D2A\u5403\u86C7", "\u6ED1\u52A8\u6216\u6309\u65B9\u5411\u952E\u8F6C\u5411\uFF0C\u907F\u5F00\u8EAB\u4F53\u548C\u8FB9\u754C"],
  armor: ["\u5766\u514B\u5BF9\u6218", "\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u7A7A\u683C\u5F00\u706B \xB7 \u89E6\u5C4F\u62D6\u52A8\u81EA\u52A8\u5C04\u51FB"],
  quest: ["\u52A8\u4F5C\u5192\u9669", "\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u7A7A\u683C\u6325\u5251 \xB7 M \u6253\u5F00\u5730\u56FE\uFF0C\u70B9\u91D1\u8272\u6807\u8BB0\u8FFD\u51FB"]
};
Object.defineProperty(modes, "open", {
  value: ["\u81EA\u7531\u73A9\u6CD5", "\u89C4\u5219\u7531\u8FD9\u6B3E\u6E38\u620F\u5355\u72EC\u5B9A\u4E49"]
});
var effects = {
  score: "\u5F97\u5206",
  harm: "\u53D7\u4F24",
  time: "\u52A0\u65F6",
  heal: "\u6062\u590D",
  shield: "\u62A4\u76FE",
  freeze: "\u51CF\u901F",
  magnet: "\u5438\u9644",
  double: "\u53CC\u500D",
  clear: "\u6E05\u5C4F"
};
var icons = "cat rabbit fox robot knight wizard ship dragon bee fish bird car basket ghost slime bat star coin gem apple heart flower moon crystal bomb rock fire bolt shield key box carrot drop ball mushroom tree tank".split(
  " "
);
var questIcons = [
  .../* @__PURE__ */ new Set([
    ...Object.keys(classes),
    ...Object.keys(relics),
    ...Object.keys(foes)
  ])
];
var controlsFor = (g) => g.mode === "open" ? g.program.controls : g.mode === "quest" ? questControls(g) : modes[g.mode][1];
var isBoard = (mode) => ["match", "pairs", "snake"].includes(mode);
var unit = (mode, item) => mode === "quest" ? counter(item) : mode === "armor" ? "\u8F86" : mode === "pairs" ? "\u5BF9" : mode === "match" ? "\u5757" : mode === "snake" ? "\u4EFD" : "\u5206";
function objective(g) {
  if (g.mode === "open") return g.program.goal;
  if (g.mode === "quest") {
    const item = g.objects.find((o) => o.effect === "score")?.name || "\u6708\u6676", enemy = g.objects.find((o) => o.effect === "harm")?.name;
    return (enemy ? "\u51FB\u8D25" + enemy + "\uFF0C" : "\u548C\u5E73\u63A2\u7D22\uFF0C") + "\u6536\u96C6 " + g.goal + " " + counter(g.objects.find((o) => o.effect === "score")) + item + (g.story ? enemy ? "\u5E76\u6218\u80DC\u9996\u9886\uFF0C\u8FD4\u56DE\u4EA4\u4ED8" : "\uFF0C\u8FD4\u56DE\u4EA4\u4ED8" : "");
  }
  return g.mode === "survive" ? "\u575A\u6301 " + g.seconds + " \u79D2" : g.seconds + " \u79D2\u5185" + ({ armor: "\u51FB\u6BC1 ", pairs: "\u914D\u5BF9 ", match: "\u6D88\u9664 ", snake: "\u5403\u5230 " }[g.mode] || "\u83B7\u5F97 ") + g.goal + " " + unit(g.mode);
}

// src/ai/openRuntime.js
var fields2 = ["init", "press", "update", "draw"];
var bound = (v, l, h) => Math.max(l, Math.min(h, v));
var err = (m) => {
  throw Error(m);
};
var value = (v) => {
  if (typeof v === "number" && Number.isFinite(v) || typeof v === "string" || typeof v === "boolean")
    return String(v);
  err("\u6587\u5B57\u548C\u6309\u952E\u53EA\u80FD\u4F7F\u7528\u5B57\u7B26\u4E32\u3001\u6570\u5B57\u6216\u5E03\u5C14\u503C");
};
function numbers(...xs) {
  for (const x of xs)
    if (!Number.isFinite(x) || Math.abs(x) > 1e7)
      err("\u7ED8\u56FE\u6216\u70B9\u51FB\u53C2\u6570\u5FC5\u987B\u662F\u6709\u6548\u6570\u5B57");
}
function tint(color) {
  if (typeof color !== "string" || !/^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(color))
    err("\u989C\u8272\u8BF7\u4F7F\u7528 #RRGGBB \u5341\u516D\u8FDB\u5236\u503C");
  return color;
}
function stateSize(s) {
  let count2 = 0, chars = 0;
  const path = /* @__PURE__ */ new Set();
  function scan(v, depth) {
    if (++count2 > 6e3 || depth > 24) err("\u72B6\u6001\u8FC7\u5927\uFF0C\u51CF\u5C11\u4FDD\u7559\u7684\u5BF9\u8C61\u6570\u91CF\u6216\u5C42\u7EA7");
    if (v === null || typeof v === "boolean" || Number.isFinite(v)) return;
    if (typeof v === "string") {
      chars += v.length;
      if (chars > 96e3) err("\u6301\u4E45\u6587\u5B57\u8D85\u9650");
      return;
    }
    if (!v || typeof v !== "object" || path.has(v))
      err("\u72B6\u6001\u4E2D\u51FA\u73B0\u5FAA\u73AF\u5F15\u7528\u3001\u672A\u5B9A\u4E49\u503C\u6216\u65E0\u6548\u6570\u5B57");
    path.add(v);
    for (const k of Object.keys(v)) {
      chars += k.length;
      scan(v[k], depth + 1);
    }
    path.delete(v);
  }
  scan(s, 0);
}
function graphics(ctx, t, track) {
  let left = 900;
  const use = (amount = 1) => {
    if ((left -= amount) < 0) err("\u6BCF\u5E27\u7ED8\u5236\u8FC7\u591A\uFF0C\u8BF7\u7F29\u5C0F\u5FAA\u73AF");
    track.calls++;
  };
  function rect2(x, y, w, h, c) {
    use();
    numbers(x, y, w, h);
    tint(c);
    if (ctx) {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    }
    if (w * h !== 0 && x < 960 && y < 540 && x + w > 0 && y + h > 0)
      track.visible++;
  }
  function circle(x, y, r, c) {
    use();
    numbers(x, y, r);
    tint(c);
    if (r < 0 || r > 4096) err("\u5706\u534A\u5F84\u9700\u4ECB\u4E8E 0 \u81F3 4096");
    if (ctx) {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (r && x - r < 960 && x + r > 0 && y - r < 540 && y + r > 0)
      track.visible++;
  }
  function line(x, y, u, v, c, w = 2) {
    use();
    numbers(x, y, u, v, w);
    tint(c);
    if (ctx) {
      ctx.strokeStyle = c;
      ctx.lineWidth = bound(w, 0.5, 56);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(u, v);
      ctx.stroke();
    }
    if (Math.max(x, u) >= 0 && Math.min(x, u) < 960 && Math.max(y, v) >= 0 && Math.min(y, v) < 540)
      track.visible++;
  }
  function text(str, x, y, size2 = 22, c = "#fff") {
    use(2);
    numbers(x, y, size2);
    tint(c);
    const label = value(str).slice(0, 110);
    if (ctx) {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold " + bound(size2, 10, 104) + "px sans-serif";
      ctx.fillStyle = "#080b22";
      ctx.fillText(label, x, y + 2, 925);
      ctx.fillStyle = c;
      ctx.fillText(label, x, y, 925);
    }
    if (label.trim() && x >= 0 && y >= 0 && x < 960 && y < 540) track.visible++;
  }
  function sprite(icon, x, y, size2 = 48, c) {
    use(5);
    numbers(x, y, size2);
    if (!icons.includes(icon)) err("\u672A\u77E5\u56FE\u6848 " + value(icon).slice(0, 40));
    if (c !== void 0) tint(c);
    if (ctx) paintSprite(ctx, icon, x, y, bound(size2, 1, 330), c, t);
    if (x >= 0 && y >= 0 && x < 960 && y < 540) track.visible++;
  }
  function button(label, x, y, w, h, c = "#6ee7b7") {
    numbers(x, y, w, h);
    tint(c);
    if (w <= 0 || h <= 0) err("\u6309\u94AE\u5BBD\u9AD8\u5FC5\u987B\u4E3A\u6B63\u6570");
    if (x < 0 || y < 0 || x + w > 961 || y + h > 541)
      err("\u6309\u94AE\u8D85\u51FA 960\xD7540 \u753B\u5E03");
    track.buttons.push([x + w / 2, y + h / 2]);
    rect2(x, y + 4, w, h, "#0b0e23");
    rect2(x, y, w, h, c);
    const hex = c.length === 4 ? c.slice(1).split("").map((ch) => ch + ch).join("") : c.slice(1);
    const light = [0, 2, 4].reduce(
      (sum, i2) => sum + parseInt(hex.slice(i2, i2 + 2), 16) * [0.25, 0.65, 0.1][i2 / 2],
      0
    ) > 140;
    const title = value(label).slice(0, 40);
    if (ctx) {
      ctx.fillStyle = light ? "#12182e" : "#ffffff";
      ctx.font = "bold " + bound(Math.min(h * 0.45, w / (title.length + 1)), 12, 26) + "px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(title, x + w / 2, y + h / 2, Math.max(1, w - 12));
    }
  }
  return { rect: rect2, circle, line, text, sprite, button };
}
function compile(game) {
  return Object.fromEntries(
    fields2.map((k) => {
      try {
        return [k, compileLogic(game.program[k], { init: k === "init" })];
      } catch (e) {
        throw Error(k + " \xB7 " + e.message);
      }
    })
  );
}
function keyName(k) {
  const n = value(k).toLowerCase().replace(/^arrow/, "");
  return n === " " ? "space" : n;
}
function createOpenRun(game, sound = () => {
}, compiled = compile(game)) {
  const s = {}, keys = /* @__PURE__ */ new Set();
  let t = 0, mx = 480, my = 270, held = false, result = null, seed = game.seed, lastSound = -1;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const input = {
    s,
    rand,
    random: rand,
    key: (k) => keys.has(keyName(k)),
    sound: () => {
      if (t - lastSound >= 0.08) {
        sound("prize");
        lastSound = t;
      }
    },
    win: () => {
      result ??= "won";
    },
    lose: () => {
      result ??= "lost";
    }
  };
  function call(k, extra) {
    try {
      compiled[k]({ ...input, t, mx, my, held, ...extra });
      stateSize(s);
    } catch (e) {
      throw Error(k + " \xB7 " + e.message);
    }
  }
  call("init");
  function press(x, y) {
    if (result) return;
    mx = x;
    my = y;
    held = true;
    call("press", {
      x,
      y,
      inside: (l, top, w, h) => {
        numbers(l, top, w, h);
        return x >= l && x < l + w && y >= top && y < top + h;
      }
    });
  }
  return {
    s,
    press,
    move(x, y) {
      mx = x;
      my = y;
    },
    up() {
      held = false;
    },
    key(k, on) {
      if (on) keys.add(keyName(k));
      else keys.delete(keyName(k));
    },
    release() {
      keys.clear();
      held = false;
    },
    update(dt) {
      if (!result) {
        t += dt;
        call("update", { dt });
      }
    },
    draw(ctx) {
      const trace = { buttons: [], visible: 0, calls: 0 };
      if (ctx) paintWorld(ctx, game.theme, t, game.seed);
      call("draw", graphics(ctx, t, trace));
      return trace;
    },
    get time() {
      return t;
    },
    get result() {
      return result;
    }
  };
}

// src/ai/openPlayer.js
function mountOpenGame(canvas, game, host) {
  const c = canvas.getContext("2d");
  let phase = "ready", run2, prior, id, closed = false, dirty = true, issue = "", last = -Infinity;
  const state = { time: 0, score: 0, damage: 0 };
  const scale = () => Math.min(canvas.width / 960, canvas.height / 540);
  function point(x, y) {
    const k = scale();
    return [
      (x - canvas.width / 2) / k + 480,
      (y - canvas.height / 2) / k + 270
    ];
  }
  function change(next) {
    phase = next;
    if (next !== "run") run2?.release();
    dirty = true;
    host.phase?.(phase);
  }
  function protect(fn) {
    try {
      fn();
      if (phase === "run" && run2?.result) change(run2.result);
    } catch (e) {
      issue = String(e.message || "\u89C4\u5219\u6267\u884C\u5931\u8D25").slice(0, 78);
      change("lost");
    }
  }
  function reset2() {
    issue = "";
    run2 = null;
    state.time = 0;
    run2 = createOpenRun(game, (v) => host.sound?.(v));
  }
  function activate() {
    if (phase === "pause") {
      change("run");
      return;
    }
    protect(() => {
      reset2();
      change("run");
      host.sound?.("start");
    });
  }
  function label(v, x, y, size2, col, max2 = 790) {
    c.font = "bold " + size2 + "px sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = col;
    c.fillText(v, x, y, max2);
  }
  function panel(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x + 8, y, w - 16, h);
    c.fillRect(x, y + 8, 8, h - 16);
    c.fillRect(x + w - 8, y + 8, 8, h - 16);
  }
  function draw() {
    const k = scale();
    c.save();
    try {
      c.fillStyle = "#0d1021";
      c.fillRect(0, 0, canvas.width, canvas.height);
      c.translate((canvas.width - 960 * k) / 2, (canvas.height - 540 * k) / 2);
      c.scale(k, k);
      c.beginPath();
      c.rect(0, 0, 960, 540);
      c.clip();
      c.save();
      try {
        if (run2 && !issue) protect(() => run2.draw(c));
      } finally {
        c.restore();
      }
      if (phase === "run") {
        panel(827, 15, 86, 46, "#10142b");
        label("\u2161   P", 870, 39, 20, "#fff", 75);
      } else {
        c.fillStyle = "rgba(5,8,26,.58)";
        c.fillRect(0, 0, 960, 540);
        panel(137, 85, 686, 384, "#0c1123");
        panel(139, 87, 682, 380, "#384761");
        panel(141, 89, 678, 376, "#141b30");
        label(
          issue ? "\u68C0\u67E5\u6E38\u620F\u903B\u8F91" : phase === "pause" ? "\u6682\u505C\u4E2D" : phase === "ready" ? "\u6E38\u7A3F   /   \u81EA\u7531\u73A9\u6CD5" : game.title,
          480,
          137,
          19,
          "#a9e9da",
          564
        );
        const title = issue ? "\u89C4\u5219\u8FD0\u884C\u4E2D\u65AD" : phase === "won" ? "\u6311\u6218\u6210\u529F" : phase === "lost" ? "\u6311\u6218\u5931\u8D25" : game.title;
        label(title, 480, 201, 52, issue ? "#ffac9f" : "#f6f6ff", 600);
        label(issue || game.program.goal, 480, 268, 25, "#f2f4ff", 630);
        label(
          issue ? "\u8BF7\u7F16\u8F91\u89C4\u5219\u540E\u91CD\u8BD5" : game.program.controls,
          480,
          311,
          20,
          "#bdc8da",
          630
        );
        panel(350, 366, 260, 64, "#6bab57");
        panel(350, 361, 260, 63, "#bbf783");
        label(
          phase === "ready" ? "\u5F00\u59CB\u6E38\u620F" : phase === "pause" ? "\u7EE7\u7EED\u6E38\u620F" : "\u518D\u73A9\u4E00\u6B21",
          480,
          393,
          25,
          "#101c1a"
        );
      }
    } finally {
      c.restore();
    }
    host.overlay?.(phase);
  }
  function frame(now) {
    if (closed) return;
    now = Number.isFinite(now) ? now : Date.now();
    let dt = prior == null ? 0 : Math.min(0.1, Math.max(0, (now - prior) / 1e3));
    prior = now;
    if (phase === "run")
      protect(() => {
        while (dt > 0 && !run2.result) {
          const step = Math.min(dt, 1 / 60);
          run2.update(step);
          dt -= step;
        }
        state.time = run2.time;
      });
    if (phase === "run" || dirty || now - last > 700) {
      dirty = false;
      draw();
      last = now;
    }
    id = host.frame(frame);
  }
  function pause() {
    if (phase === "run") change("pause");
  }
  function down(a, b) {
    const [x, y] = point(a, b);
    if (phase !== "run") {
      if (x >= 335 && x <= 625 && y >= 345 && y <= 439) activate();
      return;
    }
    if (x > 815 && x < 940 && y < 72) {
      pause();
      return;
    }
    if (x >= 0 && y >= 0 && x <= 960 && y <= 540)
      protect(() => run2.press(x, y));
  }
  function key(k, on) {
    const n = k.toLowerCase();
    if ((n === "p" || n === "escape") && on) {
      if (phase === "pause") activate();
      else pause();
      return;
    }
    if (phase !== "run") {
      if (on && (n === "enter" || n === " ")) activate();
      return;
    }
    run2.key(n, on);
  }
  protect(reset2);
  draw();
  id = host.frame(frame);
  return {
    state,
    down,
    key,
    pause,
    move(a, b) {
      if (phase === "run") run2.move(...point(a, b));
    },
    up() {
      run2?.up();
    },
    get phase() {
      return phase;
    },
    get error() {
      return issue;
    },
    destroy() {
      closed = true;
      host.cancel(id);
    }
  };
}

// src/ai/questSouth.js
var southWalls = [
  [768, 540, 839, 783],
  [768, 879, 839, 1080],
  // The bridge rails project slightly beyond the water.
  [733, 782, 876, 798],
  [733, 868, 876, 885],
  [0, 540, 35, 1080],
  [0, 1039, 768, 1080],
  [839, 1039, 1920, 1080],
  [25, 588, 352, 752],
  [550, 597, 685, 725],
  [677, 630, 782, 743],
  [541, 919, 765, 1042],
  [54, 923, 370, 1042],
  [864, 692, 925, 746],
  [877, 933, 930, 979],
  // Forest perimeter and trunks, leaving both roads and the clearing open.
  [935, 540, 1360, 653],
  [1520, 540, 1919, 653],
  [1876, 533, 1920, 1080],
  [942, 635, 993, 721],
  [1007, 683, 1075, 748],
  [1207, 653, 1260, 718],
  [1797, 648, 1863, 751],
  [978, 932, 1062, 1025],
  [1176, 966, 1268, 1042],
  [1552, 942, 1610, 1039],
  [1120, 644, 1190, 733],
  [1580, 617, 1732, 750],
  [1719, 925, 1876, 982],
  [1116, 928, 1180, 970]
];
function paintSouth({
  dot,
  b,
  oval,
  bloom,
  bush,
  tree,
  tuft,
  rand,
  forest: forest2,
  pine: pine2,
  orchard: orchard2,
  ink: ink6
}) {
  const { cos: cos3, sin: sin4, abs: abs3, round: round3, hypot } = Math;
  const dark = "#221c41", glow = "#7afdfa", light = "#fffcb9", golden = "#ffcb54", wood2 = "#9d512e", oak2 = "#653333";
  const blue = [
    "#181d46",
    "#21255a",
    "#2f3b7a",
    "#3157a7",
    "#317fbb",
    "#3badc2",
    "#8bf6d4"
  ];
  const violet = [
    "#271d4e",
    "#382464",
    "#4d3280",
    "#6d4bb2",
    "#875fcd",
    "#ae87e7",
    "#ebcaff"
  ];
  const box = (x, y, w, h, col, edge = ink6) => {
    b(x, y, w, h, edge);
    b(x + 1, y + 1, w - 2, h - 2, col);
  };
  function path(x, y) {
    return Math.min(
      abs3(y - 414 - 5 * sin4(x * 0.028) - 2 * sin4(x * 0.063)) - 22,
      abs3(x - 239 - 5 * sin4(y * 0.048 - 0.7)) - 22,
      abs3(x - 720 - 7 * sin4(y * 0.039 + 2)) - 22,
      Math.max(y - 414, abs3(x - 95 + sin4(y * 0.035) * 6) - 13, 360 - y),
      Math.max(y - 414, abs3(x - 828 + sin4(y * 0.04) * 4) - 16, 348 - y),
      Math.max(y - 414, abs3(x - 362 + sin4(y * 0.05) * 4) - 11, 355 - y),
      hypot((x - 722) * 0.64, y - 410) - 44
    );
  }
  const turf = [
    ["#91cb48", "#98d34c", "#a6d950"],
    ["#65ab52", "#75b856", "#8bc856"],
    ["#388a66", "#4c9d70", "#5aa96f"],
    ["#2a737a", "#308881", "#429b83"],
    ["#225477", "#2b657f", "#377783"],
    ["#283969", "#2d4379", "#334f81"]
  ];
  const trail = [
    ["#edb969", "#f3c473", "#fad086", "#e6ac5b", "#ca9551", "#a6be44"],
    ["#cbac64", "#d9bd73", "#edd78d", "#bca35f", "#9b884b", "#7cb352"],
    ["#a6a876", "#b1b780", "#c4c98c", "#8ea373", "#71906d", "#5e9b72"],
    ["#71948b", "#8ba797", "#9eb79e", "#669c8f", "#51827f", "#398e77"],
    ["#597b9a", "#6e92a6", "#83a9b3", "#4c7a8f", "#416a86", "#296a77"],
    ["#505d99", "#626ea5", "#737fb7", "#484e88", "#3a4276", "#254775"]
  ];
  function depth(x, y) {
    const q = sin4(0.072 * x + 0.1 * y) * 9 + sin4(0.125 * x - 0.043 * y) * 5 + 2 * sin4(0.53 * x + 0.38 * y);
    return Math.min(
      5,
      Math.max(
        0,
        Math.floor(Math.min((x - 424 + q) / 28, (y - 267 + q * 0.5) / 13))
      )
    );
  }
  for (let y = 270; y < 540; y++) {
    for (let x = 0; x < 960; x++) {
      const d = depth(x, y), r = path(x, y) + rand(4) * 0.72 + sin4(x * 0.3 + y * 0.2), t = trail[d];
      const pattern = sin4(0.083 * x + 0.05 * y) + sin4(y * 0.14 + 0.2 * sin4(0.2 * x)) + 0.44 * sin4(y * 0.19 + x * 0.23);
      const value2 = pattern > 1.2 ? 2 : pattern > -0.8 ? 1 : 0;
      dot(
        x,
        y,
        r < -4 ? t[pattern > 1.74 ? 2 : pattern > -0.45 ? 1 : 0] : r < -2 ? t[3] : r < 0 ? t[4] : r < 2 ? t[5] : turf[d][value2]
      );
    }
  }
  const star = (x, y, c) => {
    b(x - 1, y, 3, 1, c);
    b(x, y - 2, 1, 5, c);
    dot(x, y, "#ffffff");
  };
  for (let i2 = 0; i2 < 7150; i2++) {
    const x = rand(960), y = 270 + rand(270), p = path(x, y), d = depth(x, y);
    if (p < -2) {
      b(x, y, 1 + rand(5), 1, rand(2) ? trail[d][3] : trail[d][2]);
      if (i2 % 9 === 0) {
        b(x - 1, y + 1, 4, 1, trail[d][4]);
        b(x, y, 3, 1, d >= 4 ? "#8292c8" : "#ffde8b");
      }
    } else if (d < 2) {
      if (i2 % 4 === 0) tuft(x, y);
      else b(x, y, 1 + rand(4), 1, rand(3) ? "#c0e556" : "#7eba42");
    } else if (d >= 4) {
      if (i2 % 18 === 0) {
        b(x, y, 1, 3, "#3876a3");
        b(x + 2, y + 1, 1, 2, "#446db0");
        dot(x + 1, y - 1, "#5cb9ca");
        dot(x + 3, y, "#6956b4");
      } else b(x, y, 1 + rand(4), 1, rand(3) ? "#3a538b" : "#242c62");
      if (i2 % 53 === 0) star(x, y, rand(2) ? "#71f6ff" : "#d69eff");
    }
  }
  for (let i2 = 0; i2 < 92; i2++) {
    const x = rand(482), y = 275 + rand(260);
    if (path(x, y) > 13)
      for (let j = 0; j < 3; j++)
        bloom(
          x + rand(10),
          y + rand(5),
          ["#fffaa9", "#ff8d66", "#fffbdc"][i2 % 3]
        );
  }
  function plank(x, y, w, h) {
    box(x, y, w, h, wood2);
    b(x + 1, y + 1, w - 2, 1, golden);
    b(x + 1, y + 2, w - 2, 1, "#eb9744");
    if (h >= 6) b(x + 1, y + 1, 1, h - 2, "#dda55b");
  }
  for (let y = 270; y < 540; y++) {
    const l = 384 + round3(sin4(y * 0.072) * 2 + sin4(y * 0.28)), r = 419 + round3(sin4(y * 0.068 + 1) * 2 + sin4(y * 0.29));
    for (const [i2, c] of [
      [-4, "#68963b"],
      [-3, "#996543"],
      [-1, "#634b43"],
      [0, "#287482"],
      [2, "#47dad0"],
      [4, "#3bbdd4"],
      [8, "#2da4d3"]
    ])
      b(l + i2, y, r - l + 1 - i2 * 2, 1, c);
    if (rand(4) === 0) b(l + 5 + rand(18), y, rand(7) + 2, 1, "#94f8ea");
    if (y % 8 === 1) b(l - 3, y, 3, 2, "#dc9845");
    if (rand(12) === 0) tuft(r + 4, y);
  }
  for (let i2 = 0; i2 < 14; i2++) {
    const x = 389 + rand(24), y = 272 + rand(256);
    oval(x, y + 1, 4, 2, "#218db4");
    oval(x, y, 3, 2, "#4da649");
    b(x - 2, y - 1, 4, 1, "#b9ee60");
    if (i2 % 2) star(x + 1, y - 2, "#ffadd7");
  }
  b(369, 396, 65, 46, ink6);
  for (let i2 = 0; i2 < 11; i2++) {
    const x = 369 + 6 * i2, y = 396 - round3(3 * sin4(i2 * 0.314));
    plank(x, y, 6, 46);
    b(x + 1, y + 2, 4, 39, rand(2) ? "#cb773b" : "#de8a46");
    b(x + 1, y + 3, 1, 38, "#f3b859");
    b(x + 3, y + 4 + rand(18), 1, 10, "#a95934");
    dot(x + 2, y + 5, oak2);
    dot(x + 2, y + 38, ink6);
  }
  for (const y of [391, 434]) {
    plank(367, y, 70, 6);
    for (const x of [367, 387, 410, 430]) {
      plank(x, y - 5, 7, 13);
      box(x - 1, y - 6, 9, 5, golden);
      b(x, y - 5, 6, 1, light);
    }
  }
  function fence(x, y, w) {
    for (const j of [-8, -3]) plank(x, y + j, w + 4, 4);
    for (let i2 = 0; i2 <= w; i2 += 16) {
      plank(x + i2, y - 11, 5, 14);
      b(x + i2 + 1, y - 12, 3, 2, golden);
    }
  }
  function wheat(x, y, w, h) {
    b(x, y, w, h, "#ad6637");
    for (let row = 5; row < h; row += 6) {
      b(x, y + row, w, 2, "#8e532b");
      for (let col = 3; col < w - 2; col += 3) {
        const i2 = x + col + rand(2), j = y + row + rand(3), high = j - 7 - rand(6);
        b(i2, j - 9, 1, 9, "#ffba31");
        b(i2 - 1, j - 6, 1, 6, "#c4832a");
        b(i2 - 1, high, 3, j - high - 3, rand(2) ? "#ea9922" : "#ffb529");
        b(i2 - 1, high, 1, 5, "#ffe460");
        b(i2, high - 2, 1, 5, "#fff3a3");
        dot(i2 + 1, high + 1, "#ffec66");
        dot(i2 - 1, j - 2, "#fff268");
      }
    }
    fence(x, y + h + 1, w - 2);
  }
  wheat(13, 304, 149, 64);
  wheat(277, 310, 66, 48);
  wheat(26, 461, 158, 62);
  wheat(294, 468, 76, 55);
  function line(x, y, u, v, width, color) {
    const n = Math.ceil(Math.max(abs3(u - x), abs3(v - y))) || 1;
    for (let i2 = 0; i2 <= n; i2++)
      b(
        round3(x + (u - x) * i2 / n) - width,
        round3(y + (v - y) * i2 / n) - width,
        width * 2 + 1,
        width * 2 + 1,
        color
      );
  }
  function wheel(x, y) {
    for (let i2 = 0; i2 < 30; i2++)
      b(
        x + 2 + rand(17),
        y + rand(13),
        2,
        21 + rand(5),
        rand(2) ? "#82e7ee" : "#47bfd7"
      );
    for (let j = 0; j < 20; j++)
      oval(
        x + rand(24),
        y + 27 + rand(6),
        2 + rand(4),
        2,
        rand(2) ? "#d6ffff" : "#68e1e6"
      );
    for (let i2 = 0; i2 < 8; i2++) {
      const a = i2 * Math.PI / 4;
      line(x, y, x + cos3(a) * 23, y + sin4(a) * 23, 2, ink6);
      line(x, y, x + cos3(a) * 23, y + sin4(a) * 23, 1, "#b76732");
    }
    for (let i2 = 0; i2 < 360; i2++) {
      const a = i2 * Math.PI / 180;
      for (const [r, c] of [
        [19, ink6],
        [23, ink6],
        [20, wood2],
        [21, wood2],
        [22, "#efa852"]
      ])
        dot(x + cos3(a) * r, y + sin4(a) * r, c);
    }
    for (let i2 = 0; i2 < 12; i2++)
      plank(x + cos3(i2 * 0.524) * 24 - 4, y + sin4(i2 * 0.524) * 24 - 2, 9, 6);
    for (const k of [-24, -6]) plank(x + k, y, 7, 29);
    plank(x - 26, y - 3, 30, 7);
    oval(x, y, 7, 7, ink6);
    oval(x, y, 5, 5, "#ef903b");
    oval(x, y, 3, 3, oak2);
    dot(x - 1, y - 1, golden);
  }
  wheel(373, 341);
  function mill(x, y) {
    oval(x + 5, y, 47, 10, "#9c812d");
    for (let j = 0; j < 60; j++) {
      const r = 31 - Math.floor(j * 0.21);
      b(x - r, y - j, r * 2 + 1, 1, ink6);
      b(x - r + 2, y - j, r * 2 - 3, 1, "#af6140");
      b(x - r + 3, y - j, r * 2 - 10, 1, "#f0b364");
      b(x - r + 4, y - j, r * 2 - 19, 1, "#ffdf94");
      if (j % 5 === 0)
        for (let k = -r + 5; k < r - 5; k += 10)
          b(x + k + rand(3), y - j, 6, 2, k < 0 ? "#eaba77" : "#ce8453");
    }
    for (const j of [0, 29, 51])
      plank(x - 32 + j / 5, y - j - 5, 65 - 2 * j / 5, 6);
    for (let j = 0; j < 30; j++) {
      const r = 1 + Math.floor(Math.sqrt(j) * 5.4);
      const v = y - 86 + j;
      b(x - r - 1, v, r * 2 + 3, 2, ink6);
      b(x - r + 1, v, r * 2 - 1, 1, j % 5 === 0 ? "#79223a" : "#a82f38");
      b(x - r + 2, v, r * 1.47, 1, j % 5 === 0 ? "#ae3633" : "#ec5831");
      b(x - r + 3, v, r * 0.57, 1, j % 5 === 0 ? "#e8582d" : "#ff9052");
      if (j % 5 === 1) b(x - r + 3, v, r * 1.2, 1, "#ffba60");
    }
    oval(x, y - 86, 4, 4, ink6);
    oval(x, y - 87, 3, 3, golden);
    for (const d of [-1, 1]) {
      const u = x + 18 * d;
      box(u - 6, y - 23, 13, 13, oak2);
      box(u - 4, y - 21, 9, 10, golden);
      b(u, y - 21, 1, 10, wood2);
      b(u - 5, y - 17, 10, 1, wood2);
      b(u - 3, y - 20, 3, 2, light);
      plank(u - 7, y - 12, 15, 4);
    }
    oval(x, y - 19, 10, 10, ink6);
    b(x - 10, y - 19, 21, 19, ink6);
    oval(x, y - 19, 8, 8, wood2);
    b(x - 8, y - 19, 17, 18, wood2);
    for (let j = -6; j < 8; j += 4) b(x + j, y - 22, 1, 20, oak2);
    b(x - 7, y - 15, 15, 2, oak2);
    b(x - 7, y - 6, 15, 2, oak2);
    b(x + 4, y - 10, 2, 2, light);
    plank(x - 11, y - 1, 23, 5);
    const cy = y - 54;
    for (let i2 = 0; i2 < 4; i2++) {
      let local = function(u, v) {
        return [x + u * cos3(a) - v * sin4(a), cy + u * sin4(a) + v * cos3(a)];
      };
      const a = -0.68 + i2 * Math.PI / 2;
      for (let u = 9; u <= 49; u += 0.55)
        for (let v = -6; v <= 5; v += 0.55) {
          const edge = u < 10 || u > 48 || v < -5 || v > 4;
          dot(
            ...local(u, v),
            edge ? ink6 : Math.floor(u) % 8 === 0 ? wood2 : v < 1 ? light : "#ffcd76"
          );
        }
      line(x, cy, ...local(51, -2), 2, ink6);
      line(x, cy, ...local(50, -2), 1, wood2);
      line(x, cy, ...local(50, -3), 0, golden);
    }
    for (const [r, c] of [
      [7, ink6],
      [5, golden],
      [3, oak2],
      [1, light]
    ])
      oval(x, cy, r, r, c);
  }
  mill(95, 374);
  function scarecrow(x, y) {
    plank(x - 2, y - 33, 5, 32);
    plank(x - 15, y - 24, 31, 4);
    box(x - 7, y - 23, 15, 14, "#40798c");
    b(x - 5, y - 22, 3, 12, "#77c3be");
    dot(x + 2, y - 13, light);
    b(x - 8, y - 24, 18, 4, "#ce343b");
    b(x + 7, y - 22, 5, 5, "#fc5034");
    oval(x, y - 30, 8, 8, ink6);
    oval(x, y - 30, 7, 7, "#ffbf46");
    b(x - 3, y - 30, 2, 3, ink6);
    b(x + 2, y - 30, 2, 3, ink6);
    b(x - 1, y - 26, 3, 1, oak2);
    box(x - 7, y - 40, 15, 7, "#ed961f");
    box(x - 12, y - 35, 25, 5, golden);
    b(x - 11, y - 34, 21, 1, light);
  }
  scarecrow(78, 481);
  scarecrow(313, 481);
  for (let i2 = 0; i2 < 17; i2++) {
    bush(4 + rand(7), 295 + i2 * 16, 10 + rand(6), orchard2);
    if (i2 % 2 === 0) tree(0, 310 + i2 * 16, 16 + rand(4), forest2);
  }
  for (const [x, y] of [
    [168, 323],
    [324, 322],
    [276, 503],
    [372, 505],
    [41, 482],
    [447, 370],
    [455, 487]
  ])
    tree(x, y, 17, orchard2);
  for (const [x, y] of [
    [49, 375],
    [138, 378],
    [274, 362],
    [348, 365],
    [190, 497],
    [279, 518],
    [365, 522],
    [432, 365],
    [445, 476]
  ])
    bush(x, y, 12, orchard2, true);
  function grove(x, y, r, p = blue) {
    tree(x, y, r, p);
    oval(x + 3, y - 1, r + 4, round3(r * 0.47) + 1, dark);
    oval(x + 1, y - 3, r - 1, round3(r * 0.32), p[1]);
    box(x - 5, y - r + 5, 12, r - 4, p[2], dark);
    b(x - 3, y - r + 6, 2, r - 8, p[3]);
    for (let i2 = 0; i2 < 7; i2++) {
      b(x - 5 - i2, y - 7 + i2, 5, 2, dark);
      b(x - 4 - i2, y - 7 + i2, 3, 1, p[3]);
      b(x + 3 + i2, y - 7 + i2, 5, 2, dark);
      b(x + 3 + i2, y - 7 + i2, 2, 1, p[2]);
      if (i2 % 2 === 0) star(x - r + rand(r * 2), y - r - rand(r + 5), p[6]);
    }
  }
  for (let x = 484; x < 960; x += 32) {
    if (abs3(x - 720) > 39)
      tree(x, 301 + rand(11), 15 + rand(8), x % 3 ? pine2 : forest2);
    if (abs3(x - 720) > 38)
      grove(x + 5, 321 + rand(13), 15 + rand(8), rand(4) ? blue : violet);
  }
  for (let y = 339; y < 565; y += 23)
    grove(949 + rand(18), y, 21 + rand(5), rand(3) ? blue : violet);
  for (const [x, y] of [
    [486, 358],
    [523, 371],
    [613, 357],
    [653, 346],
    [766, 337],
    [894, 348],
    [925, 373],
    [518, 491],
    [599, 517],
    [649, 539],
    [793, 513],
    [927, 480],
    [926, 532]
  ])
    grove(x, y, 19 + rand(7), rand(2) ? blue : violet);
  for (let x = 2; x < 997; x += 27) {
    if (x >= 380 && x < 424) continue;
    if (x < 480)
      tree(x, 567 + rand(7), 20 + rand(6), rand(2) ? forest2 : orchard2);
    else grove(x, 565 + rand(6), 21 + rand(5), rand(4) ? blue : violet);
  }
  function crystal3(x, y, r, lean) {
    for (let i2 = 0; i2 < r; i2++) {
      const u = x + round3(lean * i2 / r), w = round3(Math.min(r * 0.22, i2 * 0.6 + 1, (r - i2) * 0.48));
      b(u - w - 1, y - i2, w * 2 + 3, 1, dark);
      b(u - w, y - i2, 2 * w + 1, 1, i2 > r * 0.67 ? "#92eaff" : "#576bff");
      b(u - w, y - i2, w, 1, i2 > r * 0.65 ? "#d7ffff" : "#27c7f5");
      dot(u - w, y - i2, glow);
      dot(u, y - i2, light);
    }
    star(x + lean, y - r, glow);
  }
  function geode(x, y, k) {
    oval(x, y, k, round3(k * 0.29), dark);
    for (let i2 = 0; i2 < 18; i2++)
      oval(
        x + rand(k * 2) - k,
        y - rand(7),
        2 + rand(4),
        2 + rand(2),
        blue[2 + rand(4)]
      );
    crystal3(x, y - 4, k * 2, 3);
    crystal3(x - 4, y - 2, k + 4, -7);
    crystal3(x + 4, y, k, 8);
  }
  function mushroom(x, y, r, p) {
    const h = round3(r * 1.18), w = round3(r * 0.37), cy = y - h;
    oval(x, y, r, round3(r * 0.28), dark);
    for (let i2 = 0; i2 < h; i2++) {
      const t = w + round3(2 * cos3(i2 * 6 / h)), u = x + round3(2 * sin4(i2 * 6 / h));
      b(u - t - 1, y - i2, 2 * t + 3, 1, dark);
      b(u - t, y - i2, 2 * t + 1, 1, "#8e77d9");
      b(u - t + 1, y - i2, t + 1, 1, "#ffb8e6");
      b(u - t + 2, y - i2, 2, 1, "#ffecde");
    }
    if (r > 14) {
      oval(x, y - w, 5, 6, dark);
      box(x - 5, y - w, 11, w + 1, p[1], dark);
      b(x - 3, y - w, 2, w, p[3]);
      dot(x + 2, y - 4, golden);
      oval(x, y - w - 3, 2, 2, golden);
      dot(x - 1, y - w - 3, light);
    }
    oval(x, cy, r, round3(r * 0.41), dark);
    oval(x, cy, r - 1, round3(r * 0.41) - 2, "#ff78bc");
    for (let i2 = -r + 2; i2 < r - 1; i2 += 3)
      line(x, cy - 5, x + i2, cy + round3(0.3 * (r - abs3(i2))), 1, "#ffdf9a");
    for (let i2 = 0; i2 <= r * 0.72; i2++) {
      const t = round3(Math.sqrt(1 - (i2 / r / 0.72) ** 2) * r);
      b(x - t - 1, cy - i2, 2 * t + 3, 1, dark);
      b(x - t, cy - i2, 2 * t + 1, 1, p[2]);
      b(x - t, cy - i2, t + round3(t * 0.66), 1, p[i2 > r * 0.38 ? 5 : 4]);
      b(x - t, cy - i2, 2, 1, p[6]);
    }
    for (const [u, v] of [
      [-0.67, 0.17],
      [-0.34, 0.45],
      [0.22, 0.32],
      [0.67, 0.22],
      [0.04, 0.59]
    ])
      oval(
        x + round3(r * u),
        cy - round3(r * v),
        round3(r * 0.13),
        round3(r * 0.08),
        light
      );
    b(x - r + 1, cy, r * 2 - 1, 1, p[6]);
    star(x - r + 4, cy - 3, glow);
  }
  for (const [x, y, r] of [
    [580, 360, 24],
    [557, 369, 13],
    [595, 371, 8],
    [885, 486, 28],
    [865, 492, 11],
    [913, 489, 9],
    [625, 493, 12],
    [516, 361, 8],
    [643, 351, 9],
    [927, 372, 11],
    [497, 486, 13],
    [784, 509, 8]
  ])
    mushroom(x, y, r, r > 15 ? violet : blue);
  geode(571, 480, 21);
  geode(668, 329, 10);
  geode(913, 352, 12);
  geode(782, 477, 11);
  geode(528, 512, 9);
  function gate2(x, y) {
    const cy = y - 42, stone = ["#373563", "#5f5990", "#867bb1", "#ada4d2", "#d5dbfb"];
    oval(x, y, 55, 13, dark);
    for (let i2 = 0; i2 < 3; i2++) {
      const w = 48 - i2 * 4, t = y + 5 - i2 * 5;
      box(x - w, t, 2 * w + 1, 7, stone[1], dark);
      b(x - w + 1, t + 1, w * 2 - 1, 2, stone[3]);
      for (let j = -3; j <= 3; j++)
        b(x + j * 13 - 3 * i2, t + 1, 1, 4, stone[0]);
    }
    for (let i2 = 0; i2 < 26; i2++) {
      const c = i2 === 0 ? glow : i2 < 3 ? "#378bdf" : i2 < 7 ? "#4254c9" : i2 < 12 ? "#4733a4" : "#261b64";
      oval(x, cy, 25 - i2, 25 - i2, c);
      b(x - 25 + i2, cy, 51 - 2 * i2, 37 - i2 * 0.4, c);
    }
    for (let i2 = 0; i2 < 64; i2++)
      dot(x - 18 + rand(37), cy - 10 + rand(45), rand(2) ? glow : violet[5]);
    oval(x, cy + 8, 11, 11, glow);
    oval(x, cy + 7, 10, 10, "#fffad5");
    oval(x + 4, cy + 4, 9, 9, "#261b64");
    star(x + 7, cy + 5, light);
    star(x - 15, cy - 3, glow);
    star(x - 3, cy + 26, glow);
    for (let dx = -37; dx <= 37; dx++)
      for (let dy = -37; dy <= 0; dy++) {
        const r = hypot(dx, dy), a = Math.atan2(dx, -dy) * 13 / Math.PI + 0.5;
        if (r >= 25 && r < 38)
          dot(
            x + dx,
            cy + dy,
            r < 26 || r > 37 || a - Math.floor(a) < 0.1 ? dark : r > 35 ? stone[4] : r < 30 ? stone[0] : stone[2 + (Math.floor(a) + 13) % 2]
          );
      }
    for (const sign of [-1, 1]) {
      const u = x + 31 * sign;
      box(u - 9, cy, 19, 6, stone[2], dark);
      b(u - 8, cy + 1, 17, 1, stone[4]);
      for (let i2 = 0; i2 < 3; i2++) {
        const v = cy + 5 + i2 * 9;
        box(u - 6, v, 13, 11, stone[2], dark);
        b(u - 5, v + 1, 2, 9, stone[3]);
        b(u + 3, v + 1, 3, 9, stone[1]);
        b(u - 5, v + 1, 11, 1, stone[4]);
        star(u, v + 5, glow);
      }
      box(u - 9, y - 10, 19, 7, stone[2], dark);
      b(u - 8, y - 9, 17, 1, stone[4]);
      for (let i2 = 0; i2 < 11; i2++) {
        const d = 20 + i2, v = cy - round3(Math.sqrt(37 * 37 - d * d)), z = x + sign * d;
        b(z, v, 1, rand(14) + 5, blue[sign > 0 ? 4 : 3]);
        b(z, v - 1, 2, 3, blue[5]);
        dot(z, v - 1, glow);
      }
      geode(x + 42 * sign, y + 5, 10);
    }
    crystal3(x, cy - 25, 16, 0);
  }
  gate2(828, 364);
  for (const [x, y] of [
    [552, 375],
    [647, 368],
    [761, 361],
    [884, 379],
    [624, 468],
    [676, 490],
    [778, 467],
    [845, 490],
    [919, 508]
  ]) {
    for (let j = 0; j < 10; j++) {
      const u = x + rand(26) - 13, v = y + rand(9), h = 3 + rand(6);
      b(u, v - h, 1, h, "#3194aa");
      b(u - 2, v - 3, 2, 2, "#54cdc0");
      dot(u + 1, v - 3, glow);
      b(u - 1, v - h, 3, 2, j % 2 ? "#cf81ff" : "#51bdff");
      dot(u, v - h - 1, j % 2 ? "#fff6ff" : glow);
    }
    star(x + 7, y - 11, glow);
  }
}

// src/ai/questWorld.js
var questWalls = [
  [74, 78, 273, 238],
  [572, 78, 755, 229],
  [412, 145, 547, 242],
  [768, 0, 839, 308],
  [768, 399, 839, 540],
  [38, 360, 104, 417],
  [225, 455, 290, 519],
  [620, 459, 680, 519],
  // The passes always leave a path wide enough for the hero and a companion.
  [928, 0, 1036, 287],
  [926, 414, 1024, 546],
  [0, 514, 415, 546],
  [552, 514, 767, 546],
  [840, 514, 1360, 546],
  [1520, 514, 1920, 546],
  // Cherry ridge, shrine, and the two stone lanterns flanking the stair.
  [1010, 0, 1858, 146],
  [1858, 0, 1920, 532],
  [1040, 105, 1147, 234],
  [1198, 120, 1295, 261],
  [1308, 100, 1572, 229],
  [1585, 100, 1684, 258],
  [1750, 118, 1840, 231],
  [1340, 212, 1380, 277],
  [1500, 212, 1540, 277],
  [995, 383, 1049, 439],
  [1180, 383, 1230, 439],
  [1082, 485, 1150, 527],
  [1278, 432, 1336, 496],
  [1547, 423, 1609, 492],
  [1710, 391, 1810, 486],
  ...southWalls
];
var townW = 480;
var townH = 270;
var W = 2 * townW;
var H = 2 * townH;
var ink2 = "#332c42";
var oak = "#683e39";
var wood = "#995335";
var sun = "#ed9a4c";
var straw = "#ffd57b";
var milk = "#fff1bb";
var night = "#172f3c";
var forest = [
  "#154037",
  "#1c6045",
  "#24804a",
  "#4ea849",
  "#7cc744",
  "#abda4b",
  "#def16b"
];
var pine = [
  "#173e42",
  "#1e5850",
  "#227466",
  "#269254",
  "#4da645",
  "#82c648",
  "#bedb59"
];
var orchard = [
  "#284833",
  "#3f7338",
  "#649640",
  "#94b83c",
  "#bad443",
  "#e0eb59",
  "#fffa8b"
];
var sin = Math.sin;
function makeTown() {
  let seed = 2550631;
  function rand(n) {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return Math.floor(seed / 4294967296 * n);
  }
  const a = new Array(W * H);
  function b(x, y, w, h, c) {
    x = Math.round(x);
    y = Math.round(y);
    const x0 = Math.max(0, x), x1 = Math.min(W, x + Math.round(w)), y1 = Math.min(H, y + Math.round(h));
    if (x1 <= x0) return;
    for (let j = Math.max(0, y); j < y1; j++) a.fill(c, W * j + x0, W * j + x1);
  }
  function dot(x, y, c) {
    b(x, y, 1, 1, c);
  }
  function oval(x, y, r, s, c) {
    for (let j = -s; j <= s; j++) {
      const d = Math.floor(
        r * Math.sqrt(1 - j * j / ((s + 0.35) * (s + 0.35)))
      );
      b(x - d, y + j, 2 * d + 1, 1, c);
    }
  }
  function frame(x, y, w, h, c, d = ink2) {
    b(x, y, w, h, d);
    b(x + 1, y + 1, w - 2, h - 2, c);
  }
  function scatter(x, y, c) {
    b(x, y, 3, 1, c);
    b(x + 1, y - 1, 1, 3, c);
    dot(x + 2, y - 2, c);
    dot(x - 1, y - 1, c);
  }
  function bloom(x, y, color) {
    b(x, y, 1, 5, "#438539");
    b(x - 1, y + 3, 3, 1, "#579e36");
    dot(x - 2, y + 2, "#74b835");
    dot(x + 1, y + 2, "#c8ed4d");
    b(x - 1, y, 3, 2, "#8f5b45");
    b(x, y - 1, 1, 3, color);
    b(x - 1, y, 3, 1, color);
    dot(x, y, "#ffb22e");
  }
  function tuft(x, y) {
    b(x - 1, y, 4, 1, "#76b841");
    b(x, y - 1, 1, 1, "#6aa739");
    b(x + 2, y - 2, 1, 2, "#75ae39");
    b(x + 1, y - 2, 1, 2, "#c0e551");
    dot(x + 3, y - 3, "#dbeb64");
  }
  function paths(x, y) {
    return Math.min(
      Math.abs(y - 170 - 6 * sin(x * 0.033) - 2 * sin(0.092 * x)) - 21,
      Math.abs(x - 240 - 7 * sin(y * 0.044)) - 22,
      Math.max(y - 172, Math.abs(x - 88 - 3 * sin(y * 0.057)) - 14),
      Math.max(y - 180, Math.abs(x - 330 + 3 * sin(y * 0.063)) - 15),
      Math.hypot((x - 240) * 0.78, y - 114) - 40
    );
  }
  for (let y = 0; y < townH; y++) {
    for (let x = 0; x < townW; x++) {
      const grass = sin(0.083 * x + 0.05 * y) + sin(y * 0.14 + 0.2 * sin(0.2 * x)) + 0.44 * sin(y * 0.19 + x * 0.23);
      const d = paths(x, y) + rand(4) * 0.72 + sin(x * 0.3 + y * 0.2);
      a[W * y + x] = d < -5 ? grass < -0.45 ? "#edb969" : "#f3c473" : d < -2 ? "#e6ac5b" : d < 0 ? "#ca9551" : d < 2 ? "#a6be44" : grass > 1.2 ? "#a6d950" : grass > -0.8 ? "#98d34c" : "#91cb48";
    }
  }
  for (let i2 = 0; i2 < 3300; i2++) {
    const x = rand(townW), y = rand(townH), d = paths(x, y);
    if (d > 3) {
      if (i2 % 4 === 0) tuft(x, y);
      else b(x, y, 1 + rand(4), 1, rand(3) === 0 ? "#78b942" : "#bade50");
    } else if (d < -2) {
      const w = rand(5) + 1;
      b(x, y, w, 1, rand(2) ? "#e2a85f" : "#ffdb8b");
      if (i2 % 7 === 1) {
        b(x + 1, y - 1, w, 1, "#ffe69e");
        dot(x - 1, y, "#d8934e");
      }
    } else if (d > 0) scatter(x, y, "#a3d34a");
  }
  const blossom = ["#fffbd2", "#fffbd2", "#ff8165", "#ffe641", "#fff295"];
  for (let i2 = 0; i2 < 93; i2++) {
    const x = rand(townW), y = rand(townH);
    if (paths(x, y) > 11)
      for (let j = 0; j < 2 + rand(4); j++)
        bloom(x + rand(14) - 7, y + rand(7) - 3, blossom[i2 % 5]);
  }
  function crown2(x, y, r, p) {
    const base = Math.floor(r * 0.76);
    oval(x, y, r + 1, base + 1, p[0]);
    oval(x, y - 1, r, base, p[1]);
    for (let j = 0; j < 5; j++) {
      const f = r * (1 - 0.117 * j), h = Math.round(base * (1 - 0.13 * j));
      const dx = x - Math.floor(j * r * 0.072), dy = y - Math.floor((1 + j * 0.105) * base * 0.83) + h;
      oval(dx, dy, Math.floor(f), h, p[1 + j]);
      const count2 = Math.ceil(f * 0.59);
      for (let k = 0; k < count2; k++) {
        const angle = 3.14 * (k + 0.2) / count2;
        const u = Math.round(dx + Math.cos(angle) * f * 0.86), v = Math.round(dy + Math.sin(angle) * h * 0.76);
        const leaf2 = Math.max(1, Math.round(f * 0.24) + rand(3) - 1);
        oval(u, v, leaf2, Math.max(1, Math.floor(leaf2 * 0.68)), p[1 + j]);
        if (j > 1) b(u - 1, v, 1 + rand(3), 1, p[j]);
      }
    }
    for (let k = 0; k < r * 1.6; k++) {
      const u = rand(r * 2) - r, v = rand(base * 2) - base;
      if (u * u / (r * r) + v * v / (base * base) > 0.83) continue;
      const level = Math.max(
        1,
        Math.min(6, Math.floor(4.1 - v / base * 2 - u / r * 1.5) + rand(2))
      );
      const col = p[level];
      b(x + u, y + v, 2, 1, col);
      b(x + u + 1, y + v - 1, rand(3) + 1, 1, col);
    }
  }
  function tree(x, y, r, p = forest) {
    oval(x + 3, y - 1, r + 3, Math.floor(r * 0.47), "#75a638");
    oval(x + 2, y - 1, r - 1, Math.floor(r * 0.31), "#437f3e");
    frame(x - 4, y - r, 10, r, oak, night);
    b(x - 3, y - r, 3, r - 2, wood);
    for (let i2 = 0; i2 < 6; i2++) {
      b(x - 4 - i2, y - 8 + i2, 4, 2, night);
      b(x - 3 - i2, y - 8 + i2, 3, 1, wood);
      b(x + 3 + i2, y - 8 + i2, 3, 2, night);
      b(x + 3 + i2, y - 8 + i2, 1, 1, oak);
    }
    b(x - 2, y - 8, 1, 6, sun);
    crown2(x, y - r - 6, r, p);
    crown2(x + Math.round(r * 0.61), y - r - 3, Math.floor(r * 0.66), p);
    crown2(x - Math.round(r * 0.66), y - r - 2, Math.floor(r * 0.64), p);
    crown2(x - 1, y - r - 15, Math.round(r * 0.86), p);
  }
  function bush(x, y, r, p = forest, berries = false) {
    oval(x, y, r + 1, Math.floor(r * 0.45), "#4f923d");
    crown2(x, y - Math.floor(r * 0.63), r, p);
    if (berries)
      for (let j = 0; j < 5; j++) {
        const u = x + rand(r * 1.4) - r * 0.7, v = y - r * 0.45 - rand(0.6 * r);
        b(u, v, 2, 2, "#b84455");
        dot(u, v, "#ff9084");
      }
  }
  function rock(x, y, r) {
    oval(x + 1, y + 1, r + 1, Math.floor(r * 0.48), "#79a248");
    oval(x, y - 1, r, Math.floor(r * 0.62), night);
    oval(x, y - 2, r - 1, Math.floor(r * 0.57), "#69736d");
    oval(x - 1, y - 3, r - 2, Math.floor(r * 0.45), "#a3b28d");
    b(x - r / 2, y - r * 0.67, r * 0.69, 1, "#e8e2ac");
  }
  function banks(y) {
    return [
      384 + Math.round(sin(y * 0.072) * 2 + sin(y * 0.28)),
      419 + Math.round(sin(y * 0.068 + 1) * 2 + sin(y * 0.29))
    ];
  }
  for (let y = 0; y < townH; y++) {
    const [l, r] = banks(y);
    b(l - 4, y, r - l + 9, 1, "#68963b");
    b(l - 3, y, r - l + 7, 1, "#996543");
    b(l - 1, y, r - l + 3, 1, "#634b43");
    b(l, y, r - l + 1, 1, "#287482");
    b(l + 2, y, r - l - 3, 1, "#47dad0");
    b(l + 4, y, r - l - 7, 1, "#3bbdd4");
    b(l + 8, y, r - l - 14, 1, "#2da4d3");
    if (rand(3) === 0) b(l + 5 + rand(16), y, rand(6) + 2, 1, "#60dada");
    if (y % 5 === 1) b(l - 3, y, 2, 2, "#c7944b");
  }
  for (let i2 = 0; i2 < 60; i2++) {
    const y = rand(townH);
    const x = rand(2) ? banks(y)[0] : banks(y)[1];
    if (i2 % 3 === 0) rock(x, y, rand(4) + 3);
    else tuft(x - 1, y);
  }
  for (let x = -12; x < 500; x += 26 + rand(14))
    tree(x, 32 + rand(17), 20 + rand(6), pine);
  for (let x = 0; x < 480; x += 23 + rand(9)) {
    if (x > 375 && x < 421) continue;
    tree(x, 48 + rand(10), 18 + rand(7), rand(3) ? forest : pine);
  }
  for (let y = 47; y < 294; y += 34) {
    if (y > 144 && y < 210) continue;
    tree(-6, y, 20 + rand(7), rand(2) ? pine : forest);
    tree(486, y - 6, 21 + rand(5), forest);
  }
  for (let y = 0; y < townH; y += 12) {
    bush(3, y, 10 + rand(5), forest);
    bush(y > 136 && y < 222 ? 502 : 477, y, 12 + rand(3), pine);
  }
  const red2 = [
    "#452537",
    "#78313c",
    "#a03738",
    "#c54432",
    "#ed613e",
    "#ff8f47",
    "#ffbc63"
  ];
  const blue = [
    "#242b49",
    "#313866",
    "#38568b",
    "#3b76af",
    "#469acf",
    "#76c6df",
    "#b2f6e6"
  ];
  function plank(x, y, w, h, lit = false) {
    frame(x, y, w, h, lit ? wood : oak);
    b(x + 1, y + 1, w - 2, 1, lit ? straw : sun);
    b(x + 1, y + 1, 1, h - 2, lit ? sun : "#b86d39");
    if (w > 9) b(x + 3, y + 2, Math.max(1, w * 0.44), 1, lit ? sun : wood);
  }
  function wall(x, y, w, h) {
    frame(x, y, w, h, "#f5c27c");
    b(x + 2, y + 1, w - 4, h - 3, "#ffe4a5");
    b(x + w - 6, y + 1, 5, h - 2, "#d78756");
    for (let j = 0; j < w * 0.5; j++)
      b(
        x + 2 + rand(w - 8),
        y + 2 + rand(h - 6),
        1 + rand(4),
        1,
        j % 2 ? "#f2c17e" : milk
      );
    b(x, y + h - 8, w, 8, "#4b3540");
    for (let j = 0; j < 2; j++)
      for (let i2 = 1; i2 < w - 2; i2 += 8) {
        const u = x + i2, v = y + h - 7 + 3 * j;
        b(u, v, Math.min(w - i2 - 1, 7), 3, j ? "#9f7961" : "#cc9667");
        b(u, v, Math.min(w - i2 - 1, 5), 1, j ? "#d49e74" : "#ffe690");
        dot(u + 1, v + 2, "#715358");
      }
  }
  function windowBox(x, y, flowers = true) {
    frame(x - 7, y - 10, 15, 17, wood);
    b(x - 6, y - 9, 13, 15, sun);
    b(x - 5, y - 8, 11, 14, ink2);
    for (let i2 = -1; i2 < 2; i2 += 2) {
      b(x + i2 * 3 - 2, y - 7, 5, 12, "#a3492b");
      b(x + i2 * 3 - 2, y - 6, 4, 11, "#ff9f39");
      b(x + i2 * 3 - 2, y - 4, 4, 9, "#ffdb57");
      b(x + i2 * 3 - 1, y - 1, 2, 6, "#fff4a8");
      b(x + i2 * 3 - 2, y - 7, 4, 1, "#9c4930");
    }
    b(x - 6, y - 2, 12, 1, oak);
    b(x, y - 7, 1, 13, oak);
    b(x - 9, y + 6, 19, 3, ink2);
    b(x - 8, y + 6, 17, 1, straw);
    b(x - 7, y + 7, 15, 1, wood);
    if (!flowers) return;
    plank(x - 8, y + 8, 17, 4, true);
    for (let i2 = 0; i2 < 8; i2++) {
      const v = x - 7 + 2 * i2;
      b(v, y + 5 - rand(3), 2, 4, forest[rand(2) + 1]);
      b(v - 1, y + 5, 3, 1, forest[4]);
      if (i2 % 2 === 0) bloom(v, y + 2 - rand(3), i2 % 3 ? "#ff7067" : milk);
    }
  }
  function post(x, y) {
    plank(x - 3, y - 9, 7, 15, true);
    plank(x - 4, y - 11, 9, 5, true);
    b(x - 3, y - 10, 5, 1, milk);
    b(x + 1, y - 9, 2, 2, wood);
    dot(x, y, night);
  }
  function door(x, y) {
    b(x - 11, y - 22, 23, 25, ink2);
    oval(x, y - 22, 11, 9, ink2);
    oval(x, y - 22, 9, 8, sun);
    oval(x, y - 22, 8, 7, oak);
    oval(x, y - 22, 6, 6, ink2);
    oval(x, y - 23, 5, 4, "#ffc23d");
    b(x - 1, y - 26, 2, 6, wood);
    for (const d of [-1, 1])
      for (let i2 = 0; i2 < 4; i2++) dot(x + d * (i2 + 1), y - 23 - i2, oak);
    b(x - 9, y - 21, 19, 21, sun);
    b(x - 8, y - 21, 17, 22, night);
    for (let i2 = 0; i2 < 4; i2++) {
      b(x - 7 + i2 * 4, y - 19, 3, 18, i2 % 2 ? wood : "#aa5931");
      b(x - 7 + i2 * 4, y - 19, 1, 16, i2 % 2 ? "#cf7935" : "#de8c3e");
    }
    for (const v of [y - 17, y - 5]) {
      b(x - 7, v, 6, 2, ink2);
      dot(x - 4, v, straw);
    }
    frame(x + 2, y - 12, 5, 5, "#f7ae28");
    b(x + 3, y - 11, 2, 1, milk);
    plank(x - 12, y - 1, 25, 4);
    plank(x - 14, y + 2, 29, 4, true);
    for (let i2 = -1; i2 <= 1; i2 += 2) {
      plank(x - 2 + i2 * 12, y - 22, 5, 23, true);
      plank(x - 3 + i2 * 12, y - 24, 7, 5, true);
      plank(x - 3 + i2 * 12, y - 4, 7, 5);
    }
  }
  function tiles(x, y, w, z, p) {
    const h = 5 + rand(2);
    b(x, y, w, h + 1, p[1]);
    b(x + 1, y, w - 1, h, p[2]);
    b(x + 1, y, w - 2, h - 1, p[z]);
    b(x + 2, y + 1, w - 4, 1, p[Math.min(z + 1, 6)]);
    if (rand(2) === 1) b(x + 1, y + 3, 2, 1, p[z + 1]);
    if (rand(6) === 1) dot(x + w - 3, y + 2, p[1]);
  }
  function gable(x, y, r, p, window2) {
    for (let i2 = 0; i2 <= r; i2++) {
      b(x - i2, y + i2, i2 * 2 + 1, 1, ink2);
      if (i2 > 2) b(x - i2 + 2, y + i2, i2 * 2 - 3, 1, wood);
      if (i2 > 4) b(x - i2 + 4, y + i2, i2 * 2 - 7, 1, "#efbc7b");
    }
    plank(x - r, y + r - 2, 2 * r + 1, 5, true);
    plank(x - 2, y + 4, 5, r - 6);
    if (window2) windowBox(x, y + r - 10, false);
    for (const d of [-1, 1]) {
      for (let i2 = 0; i2 < r + 6; i2++) {
        const u = x + d * i2, v = y + i2;
        b(u - 1, v - 7, 3, 11, p[0]);
        b(u - 1, v - 6, 3, 4, p[3]);
        b(u - 1, v - 5, 3, 1, p[5]);
        b(u - 1, v - 1, 3, 4, oak);
        b(u - 1, v - 1, 3, 2, sun);
        if (i2 % 5 === 0) b(u, v - 6, 1, 4, p[1]);
        if (i2 % 5 !== 0) dot(u, v - 1, straw);
      }
      plank(x + d * (r + 5) - 2, y + r + 1, 6, 6, true);
    }
    frame(x - 3, y - 8, 7, 7, sun);
    b(x - 2, y - 7, 4, 2, milk);
    if (!window2) {
      oval(x, y + r - 7, 6, 6, ink2);
      oval(x, y + r - 7, 5, 5, straw);
      oval(x, y + r - 7, 4, 4, p[2]);
      b(x - 1, y + r - 10, 3, 7, milk);
      b(x - 3, y + r - 8, 7, 3, milk);
    }
  }
  function house(x, y, w, p, side) {
    const left = x - w, right = x + w;
    const top = y - 80, ridge = y - 47;
    oval(x + 3, y, w + 12, 9, "#73a13d");
    b(left - 3, y - 41, w * 2 + 9, 43, "#53763a");
    wall(left, y - 45, w * 2 + 1, 45);
    for (const dx of [-w, w, -w + 6, w - 6, -14, 14]) {
      plank(x + dx - 2, y - 43, 5, 43);
      plank(x + dx - 3, y - 7, 7, 6, true);
    }
    plank(left - 3, y - 36, w * 2 + 7, 4);
    plank(left - 1, y - 12, w * 2 + 3, 4);
    for (const d of [-1, 1]) windowBox(x + d * (w - 15), y - 23);
    door(x, y);
    const cx = x + side * (w - 12);
    frame(cx - 6, top - 12, 13, 28, "#bd7453");
    for (let j = 0; j < 6; j++) {
      b(cx - 5, top - 11 + 4 * j, 11, 1, "#ecac6b");
      b(cx - (j % 2 ? 3 : -2), top - 10 + 4 * j, 1, 3, "#84474a");
    }
    plank(cx - 8, top - 14, 17, 5, true);
    b(cx - 5, top - 13, 11, 1, ink2);
    b(left - 7, ridge - 4, w * 2 + 15, 11, ink2);
    b(left - 9, ridge + 2, w * 2 + 19, 3, oak);
    for (let i2 = left - 4; i2 < right + 6; i2 += 8) plank(i2, ridge + 3, 4, 6);
    for (let j = 0; j < 7; j++) {
      const e = w - 4 + 2 * j;
      const v = top + j * 5, l = x - e, h = x + e;
      b(l - 2, v - 1, 2 * e + 5, 7, p[0]);
      let u = l;
      while (u <= h) {
        const span = Math.min(h + 1 - u, 7 + rand(3));
        if (span >= 4) tiles(u, v, span, rand(5) === 0 ? 5 : j > 4 ? 3 : 4, p);
        u += span;
      }
      for (const q of [l, h]) {
        b(q - 1, v, 3, 6, p[1]);
        b(q - 1, v, 2, 6, p[5]);
        b(q - 1, v, 2, 1, p[6]);
      }
    }
    plank(left - 11, ridge + 2, w * 2 + 23, 4, true);
    for (let j = left + 1; j < right - 1; j += 7)
      frame(j, top - 4, 8, 6, p[2], p[0]);
    b(left + 2, top - 3, w * 2 - 2, 2, p[5]);
    for (let j = left + 2; j < right; j += 7) b(j, top - 4, 1, 5, p[1]);
    gable(x, y - 61, 24, p, true);
    if (side > 0) gable(x - 32, y - 68, 10, p, false);
    for (const d of [-1, 1]) {
      bush(x + d * (w + 2), y, 9, forest, true);
      bush(x + d * (w - 6), y + 3, 7, orchard);
      for (let j = 0; j < 7; j++)
        bloom(x + d * (w + 6 - rand(20)), y - 1 + rand(4), blossom[rand(5)]);
    }
  }
  tree(152, 111, 22, pine);
  tree(38, 97, 20, forest);
  tree(274, 96, 17, forest);
  house(87, 116, 43, red2, -1);
  house(330, 112, 39, blue, 1);
  function fence(x, y, count2) {
    plank(x, y - 5, count2 * 14, 6, true);
    for (let i2 = 0; i2 <= count2; i2++) post(x + i2 * 14, y);
  }
  fence(12, 126, 4);
  fence(115, 127, 3);
  fence(277, 122, 2);
  fence(354, 124, 1);
  for (const [x, y] of [
    [43, 130],
    [57, 125],
    [139, 128],
    [151, 126],
    [286, 122],
    [351, 124],
    [363, 123]
  ])
    bush(x, y + 5, 6, forest, true);
  tree(29, 205, 22, forest);
  tree(127, 254, 21, forest);
  tree(326, 254, 20, orchard);
  for (let x = -4; x < 485; x += 27 + rand(10)) {
    if (Math.abs(x - 241) < 35 || x > 375 && x < 426) continue;
    tree(x, 307 + rand(9), 19 + rand(5), rand(3) ? forest : pine);
  }
  for (let i2 = 0; i2 < 3; i2++) {
    rock(305 + i2 * 4, 249 + i2, 4 + i2);
    bush(146 - i2 * 6, 255 + i2, 6 + i2, forest, i2 % 2);
  }
  b(381, 149, 41, 57, "#276a80");
  b(375, 154, 54, 47, oak);
  for (let i2 = 0; i2 < 9; i2++) {
    const x = 375 + 6 * i2;
    const lift = Math.round(Math.sin(i2 * 0.3927) * 3);
    const v = 155 - lift;
    plank(x, v, 7, 46, true);
    b(x + 2, v + 3, 2, 33, "#ce7e3d");
    for (let j = 0; j < 8; j++)
      b(x + 1 + rand(4), v + 2 + rand(35), 1, rand(4) + 2, j % 2 ? sun : wood);
    b(x + 2, v + 3, 2, 2, ink2);
    b(x + 2, v + 40, 2, 1, ink2);
    b(x + 1, v + 42, 4, 2, oak);
  }
  for (const y of [153, 199]) {
    for (let i2 = 0; i2 < 54; i2++) {
      const v = y - 4 - Math.round(3 * sin(i2 * 0.058));
      b(375 + i2, v, 1, 5, ink2);
      b(375 + i2, v + 1, 1, 3, sun);
      b(375 + i2, v + 1, 1, 1, straw);
    }
    for (const x of [375, 401, 428]) post(x, x === 401 ? y - 2 : y);
  }
  function lantern(x, y) {
    oval(x + 3, y, 8, 3, "#78913e");
    plank(x - 2, y - 22, 5, 23);
    plank(x - 4, y - 4, 9, 5);
    frame(x - 5, y - 34, 11, 14, oak);
    b(x - 3, y - 32, 7, 10, "#fd822c");
    b(x - 2, y - 31, 5, 8, "#ffda45");
    b(x - 1, y - 29, 2, 5, milk);
    b(x - 4, y - 33, 9, 1, straw);
    for (let i2 = 0; i2 < 7; i2++) {
      b(x - i2, y - 40 + i2, 1 + 2 * i2, 1, night);
      if (i2 > 1) b(x - i2 + 1, y - 40 + i2, i2 - 1, 1, blue[4]);
    }
    b(x - 1, y - 41, 3, 3, straw);
    plank(x - 6, y - 22, 13, 4, true);
  }
  lantern(371, 154);
  lantern(432, 154);
  const sx = 240, sy = 100;
  oval(sx + 2, sy + 16, 38, 11, "#bc8648");
  oval(sx, sy + 6, 36, 18, ink2);
  oval(sx, sy + 5, 35, 18, "#70637a");
  for (let i2 = -32; i2 < 34; i2 += 7)
    b(sx + i2, sy + 4, 1, Math.floor(18 * Math.sqrt(1 - i2 * i2 / 1296)), ink2);
  oval(sx, sy, 36, 18, ink2);
  oval(sx, sy, 35, 17, "#f7d58c");
  for (let i2 = 0; i2 < 22; i2++) {
    const t = i2 * Math.PI / 11;
    for (let j = 0; j <= 6; j++)
      dot(
        sx + (29 + j) * Math.sin(t),
        sy + (12 + j * 0.86) * Math.cos(t),
        "#7c6055"
      );
  }
  oval(sx, sy, 31, 14, "#a1796b");
  oval(sx, sy, 30, 13, night);
  oval(sx, sy + 1, 29, 12, "#197caa");
  oval(sx, sy + 2, 28, 10, "#31c0db");
  oval(sx, sy + 2, 24, 8, "#69f0e3");
  oval(sx, sy + 2, 22, 7, "#3ed7ef");
  oval(sx, sy + 2, 17, 5, "#3796d8");
  for (let i2 = 0; i2 < 46; i2++) {
    const x = sx + rand(44) - 22, y = sy + rand(12) - 5;
    b(x, y, rand(4) + 1, 1, rand(3) ? "#92ffff" : "#fffdeb");
  }
  for (const x of [sx - 30, sx - 20, sx + 20, sx + 30]) {
    const y = sy + (Math.abs(x - sx) > 24 ? 10 : 16);
    frame(x - 3, y - 1, 7, 6, "#948894");
    b(x - 2, y, 5, 1, "#ffeebb");
    b(x - 1, y + 2, 3, 1, "#5d576b");
  }
  oval(sx, sy + 1, 12, 6, "#296784");
  oval(sx, sy, 11, 5, "#9c9387");
  oval(sx, sy - 2, 10, 4, "#fff5c3");
  oval(sx, sy - 2, 8, 3, "#799ca4");
  frame(sx - 5, sy - 18, 11, 17, "#aa9074");
  b(sx - 3, sy - 15, 5, 12, "#ffdda1");
  b(sx - 2, sy - 15, 2, 11, milk);
  plank(sx - 8, sy - 14, 17, 5, true);
  for (const d of [-1, 1]) {
    for (let k = 0; k < 16; k++) {
      const x = sx + d * (7 + Math.round(Math.sqrt(k * 5))), y = sy - 14 + k;
      b(x - 2, y, 5, 1, "#2578b8");
      b(x - 1, y, 3, 1, "#75f8ff");
      dot(x, y, "#fbffff");
    }
    scatter(sx + d * 16, sy + 2, "#fffaca");
  }
  frame(sx - 14, sy - 19, 29, 6, "#c28542");
  b(sx - 12, sy - 17, 25, 2, "#ffec82");
  oval(sx, sy - 19, 15, 4, ink2);
  oval(sx, sy - 19, 14, 3, "#ffb653");
  oval(sx, sy - 19, 12, 2, "#77fefc");
  for (let j = -15; j <= 15; j++)
    for (let i2 = -15; i2 <= 15; i2++) {
      const r = Math.hypot(j, i2), cut = Math.hypot(i2 - 6, j + 6);
      if (r <= 14.5 && cut > 11.7) {
        const color = r > 13 || cut < 13 ? ink2 : r > 12 || cut < 14 ? "#ec8a3a" : i2 + j < -4 ? milk : i2 + j > 6 ? "#ffa32f" : "#ffda3e";
        dot(sx + i2, sy - 33 + j, color);
      }
    }
  for (let j = -6; j <= 6; j++) {
    const w = Math.floor(4 / (1 + 0.74 * Math.abs(j)));
    b(sx + 5 - w, sy - 38 + j, w * 2 + 1, 1, ink2);
    if (w > 0) b(sx + 6 - w, sy - 38 + j, w * 2 - 1, 1, j > 0 ? straw : milk);
  }
  for (const d of [-1, 1]) {
    bush(sx + 35 * d, sy + 15, 7, forest, true);
    bush(sx + 28 * d, sy + 19, 6, orchard);
    for (let j = 0; j < 7; j++) {
      bloom(sx + d * (26 + rand(14)), sy + 11 + rand(9), blossom[rand(5)]);
    }
  }
  for (let i2 = 0; i2 < 6; i2++) {
    const x = sx - 16 + rand(30), y = sy + 25 + rand(9);
    b(x, y, 8, 3, "#d09958");
    b(x, y - 1, 7, 3, "#ffda92");
    b(x + 2, y, 4, 1, "#edb66f");
  }
  for (const x of [29, 133, 180, 221, 278, 353, 446]) {
    const y = rand(14) + 213;
    for (let i2 = 0; i2 < 8; i2++) {
      const dx = x + rand(20) - 10, dy = y + rand(9);
      if (paths(dx, dy) > 8) bloom(dx, dy, blossom[rand(5)]);
    }
  }
  for (let i2 = 0; i2 < 4800; i2++) {
    const x = rand(townW), y = rand(townH);
    const leaf2 = a[y * W + x], palette = [pine, forest, orchard].find((p) => p.includes(leaf2));
    if (!palette) continue;
    const index = palette.indexOf(leaf2);
    if (index < 2) continue;
    const deep3 = palette[index - 1], lit = palette[Math.min(index + 1, 6)];
    b(x - 1, y, 4, 1, deep3);
    b(x, y - 1, 2, 1, leaf2);
    b(x - 1, y - 2, 2, 1, lit);
    dot(x + 1, y - 3, lit);
    if (index > 3 && rand(4) === 0) dot(x + 3, y - 2, "#ebf880");
  }
  for (const [x, y] of [
    [66, 117],
    [107, 117],
    [310, 113],
    [353, 113]
  ]) {
    for (let n = 0; n < 4; n++) {
      const u = x + rand(6), v = y + rand(7);
      bush(u, v, 4, forest);
      bloom(u, v - 3, rand(3) ? milk : "#f98376");
    }
  }
  for (const [x, y] of [
    [91, 131],
    [90, 140],
    [332, 126],
    [329, 135]
  ]) {
    for (let n = -1; n <= 1; n++) {
      const u = x + 9 * n - 4 + rand(2), v = y + rand(3) - 2;
      b(u, v, 8, 4, "#d39052");
      b(u + 1, v - 1, 6, 5, "#f3d893");
      b(u, v, 8, 3, "#ffdf97");
      b(u + 1, v - 1, 5, 1, milk);
      dot(u + 1, v + 2, "#ebbb70");
    }
  }
  for (const [x, y] of [
    [42, 76],
    [45, 76],
    [128, 76],
    [292, 72],
    [367, 72],
    [370, 72]
  ]) {
    for (let n = 0; n < 11 + rand(8); n++) {
      const u = x + Math.round(sin(n * 0.38) * 2), v = y + n;
      b(u, v, 2, 1, pine[0]);
      if (n % 3 === 0) {
        b(u - 2, v, 5, 2, pine[1]);
        b(u - 2, v, 2, 1, forest[4]);
        b(u + 2, v + 1, 2, 2, forest[4]);
        dot(u + 3, v + 1, forest[6]);
      }
    }
  }
  for (const [x, y] of [
    [384, 101],
    [419, 64],
    [416, 222],
    [385, 249]
  ]) {
    b(x - 4, y + 1, 8, 1, "#9bf7e7");
    for (let j = -3; j < 4; j++) {
      const h = rand(7) + 3;
      b(x + j, y - h, 1, h, pine[2 + rand(3)]);
      if (h > 7) {
        b(x + j, y - h - 4, 2, 5, oak);
        b(x + j, y - h - 4, 1, 3, straw);
      }
    }
  }
  for (const [x, y] of [
    [69, 207],
    [33, 241],
    [175, 136],
    [274, 143],
    [358, 215],
    [447, 92],
    [445, 245],
    [303, 201],
    [162, 245]
  ]) {
    b(x, y, 5, 2, "#718f42");
    b(x, y - 1, 4, 2, "#afb770");
    b(x + 1, y - 1, 2, 1, milk);
    for (let j = 0; j < 4; j++) {
      tuft(x + rand(19) - 10, y + rand(8) - 4);
      bloom(x + rand(12) - 6, y - rand(6) - 4, blossom[rand(5)]);
    }
  }
  const sakura = [
    "#522c4e",
    "#973961",
    "#c55376",
    "#ea7893",
    "#ff99a3",
    "#ffc2bf",
    "#fff0d1"
  ];
  const plum = [
    "#493850",
    "#743f69",
    "#a45182",
    "#cc6486",
    "#ef829a",
    "#ff9fa9",
    "#ffd4c3"
  ];
  const jade2 = [
    "#272641",
    "#343354",
    "#30516a",
    "#317184",
    "#439a9e",
    "#6fc3b5",
    "#b2f4c8"
  ];
  function trail(x, y) {
    return Math.min(
      Math.abs(y - 170 - 6 * sin(x * 0.033) - 2 * sin(x * 0.092)) - 20 + Math.min(18, Math.max(0, x - 859) * 0.3),
      Math.abs(x - 720 - 3 * sin(y * 0.047)) - 22,
      Math.hypot((x - 720) * 0.7, y - 142) - 51
    );
  }
  for (let y = 0; y < townH; y++)
    for (let x = townW; x < W; x++) {
      const g = sin(0.053 * x + 0.08 * y) + sin(y * 0.16) + sin(0.11 * x - 0.1 * y);
      const d = trail(x, y) + rand(4) * 0.76 + sin(x * 0.3 + y * 0.2);
      a[W * y + x] = d < -5 ? g < -0.9 ? "#edb969" : g > 1.6 ? "#ffcf84" : "#f3c473" : d < -2 ? "#dfa25d" : d < 0 ? "#bd9653" : d < 2 ? "#bbda53" : g < -0.7 ? "#91cb48" : g > 1.48 ? "#a6d950" : "#98d34c";
    }
  for (let i2 = 0; i2 < 1590; i2++) {
    const x = 480 + rand(480), y = rand(270), d = trail(x, y);
    if (d > 4) {
      if (i2 % 2 === 0) tuft(x, y);
      else scatter(x, y, rand(3) ? "#aee25b" : "#86c04b");
    } else if (d < -4) b(x, y, 1 + rand(4), 1, rand(2) ? "#e1aa60" : "#ffdb8d");
  }
  for (let i2 = 0; i2 < 93; i2++) {
    const x = 485 + rand(468), y = rand(270);
    if (trail(x, y) > 11)
      for (let j = 0; j < 5; j++)
        bloom(x + rand(15) - 7, y - rand(6), rand(2) ? milk : sakura[4]);
  }
  for (let j = 0; j < 30; j++) {
    const y = 108 + j * 5;
    for (let k = -2; k <= 2; k++) {
      if (j > 9 && rand(20) < j - 8) continue;
      const x = 720 + k * 8 + j % 2 * 2 - 5 + rand(2);
      b(x, y, 8, 5, "#bb7957");
      b(x, y, 7, 4, "#e7b380");
      b(x + 1, y, 5, 1, "#ffebb3");
      if (rand(2)) dot(x + 2, y + 2, "#c89770");
    }
  }
  for (let x = 492; x < 986; x += 26 + rand(12))
    tree(x, 36 + rand(11), 23 + rand(5), rand(2) ? plum : pine);
  for (let x = 494; x < 986; x += 28 + rand(7))
    tree(x, 65 + rand(12), 22 + rand(9), rand(4) ? sakura : forest);
  for (let x = 496; x < 950; x += 13 + rand(12))
    bush(x, 81 + rand(9), 10 + rand(3), rand(2) ? pine : forest, true);
  for (let y = 97; y < 271; y += 34)
    tree(949 + rand(12), y, 24 + rand(5), rand(3) ? sakura : plum);
  for (let y = 70; y < 150; y += 33)
    tree(490 + rand(10), y, 22 + rand(5), rand(2) ? forest : pine);
  for (const [x, y, r, p] of [
    [564, 110, 23, plum],
    [536, 119, 27, sakura],
    [622, 123, 32, sakura],
    [823, 124, 31, sakura],
    [897, 113, 28, plum],
    [866, 98, 20, forest]
  ]) {
    tree(x, y, r, p);
    bush(x + 14, y + 1, 8, forest);
    bush(x + 19, y + 4, 5, sakura);
    rock(x - 13, y + 4, 6);
    rock(x - 19, y + 5, 4);
  }
  function bell(x, y) {
    b(x - 1, y - 8, 3, 10, ink2);
    frame(x - 4, y - 1, 9, 5, "#d6883e");
    oval(x, y + 6, 6, 7, ink2);
    oval(x, y + 6, 5, 6, "#c83032");
    oval(x - 1, y + 6, 4, 5, "#ff672f");
    oval(x - 1, y + 6, 3, 4, "#ffa633");
    b(x - 2, y + 3, 2, 6, "#ffeba1");
    b(x - 4, y + 11, 9, 3, ink2);
    b(x - 2, y + 12, 5, 1, straw);
    b(x, y + 14, 1, 4, red2[3]);
    b(x - 1, y + 16, 3, 2, red2[4]);
  }
  function pillar(x, y, h) {
    frame(x - 4, y - h, 9, h, red2[1]);
    b(x - 3, y - h + 1, 5, h - 3, red2[3]);
    b(x - 2, y - h + 3, 2, h - 8, red2[4]);
    b(x - 3, y - h + 2, 1, h - 7, red2[5]);
    frame(x - 6, y - h - 1, 13, 5, red2[3]);
    b(x - 5, y - h, 8, 1, straw);
    frame(x - 5, y - 6, 11, 8, jade2[2]);
    b(x - 4, y - 5, 8, 1, straw);
    b(x - 4, y, 9, 1, jade2[4]);
  }
  function eaves(x, y, r, depth) {
    for (let k = -r; k <= r; k++) {
      const slope = Math.abs(k) / r;
      const lift = Math.floor(9 * slope ** 5);
      const v = y - lift;
      const h = Math.max(2, Math.round(depth * Math.min(1, (1 - slope) * 2.4)));
      b(x + k, v - h - 2, 1, h + 10, ink2);
      b(x + k, v + 4, 1, 3, red2[2]);
      b(x + k, v + 4, 1, 1, red2[5]);
      b(x + k, v - h, 1, h + 3, jade2[1]);
      const z = (k + r) % 6;
      for (let j = 0; j < h; j++) {
        const c = (j % 5 === 1 ? 1 : 0) + (z === 0 ? 0 : z === 1 ? 2 : z === 2 ? 3 : 1);
        dot(x + k, v - j, jade2[c + (k < 0 ? 2 : 1)]);
      }
      dot(x + k, v + 2, z < 2 ? jade2[2] : jade2[5]);
      dot(x + k, v - h, straw);
    }
    const w = Math.round(r * 0.58);
    frame(x - w, y - depth - 6, w * 2 + 1, 7, jade2[1]);
    b(x - w + 1, y - depth - 5, w * 2 - 1, 2, jade2[4]);
    for (const d of [-1, 1]) {
      const u = x + d * w;
      for (let i2 = 0; i2 < 6; i2++)
        b(u + d * i2 - 2, y - depth - 6 - i2, 5, 6, ink2);
      for (let i2 = 0; i2 < 5; i2++)
        b(u + d * i2 - 1, y - depth - 5 - i2, 3, 3, straw);
      frame(x + d * r - 2, y - 14, 5, 6, red2[4]);
      dot(x + d * r, y - 13, milk);
    }
  }
  function shrine(x, y) {
    oval(x, y, 83, 11, "#619840");
    for (let i2 = 0; i2 < 5; i2++) {
      const w = 62 + i2, v2 = y - 12 + 3 * i2;
      frame(x - w, v2, 2 * w + 1, 5, "#766578");
      b(x - w + 2, v2 + 1, w * 2 - 3, 1, "#d9c9ac");
      for (let k = -52; k <= 55; k += 15) dot(x + k, v2 + 1, jade2[1]);
    }
    const fy = y - 12;
    frame(x - 54, fy - 48, 109, 49, red2[1]);
    for (let i2 = -50; i2 <= 50; i2 += 5) b(x + i2, fy - 42, 4, 41, red2[2]);
    for (const d of [-1, 1]) {
      const u = x + d * 33;
      frame(u - 12, fy - 29, 25, 26, wood);
      b(u - 11, fy - 28, 22, 22, "#ffb841");
      b(u - 11, fy - 26, 22, 12, "#ffe999");
      for (let i2 = -10; i2 <= 10; i2 += 5) b(u + i2, fy - 28, 1, 23, oak);
      for (let i2 = 0; i2 < 4; i2++) b(u - 11, fy - 28 + 6 * i2, 22, 1, oak);
      pillar(x + d * 52, fy, 39);
      pillar(x + d * 17, fy, 37);
      plank(u - 18, fy - 7, 37, 4, true);
      for (let k = -14; k <= 15; k += 7) b(u + k, fy - 5, 2, 6, ink2);
    }
    frame(x - 12, fy - 32, 25, 33, oak);
    for (let j = -10; j < 12; j += 3)
      b(x + j, fy - 29, 2, 28, j < 0 ? red2[3] : red2[2]);
    b(x - 1, fy - 30, 2, 30, ink2);
    for (const d of [-1, 1]) {
      frame(x + d * 4 - 2, fy - 15, 5, 6, sun);
      b(x + d * 4 - 1, fy - 14, 2, 2, milk);
      bell(x + d * 60, fy - 28);
    }
    eaves(x, y - 48, 74, 17);
    frame(x - 29, y - 79, 59, 16, red2[2]);
    for (let k = -26; k <= 27; k += 8) frame(x + k, y - 77, 6, 11, "#ffbf50");
    eaves(x, y - 80, 48, 12);
    const v = y - 46;
    frame(x - 9, v - 6, 19, 20, straw);
    b(x - 7, v - 5, 15, 17, ink2);
    oval(x, v + 3, 5, 6, "#ffc54a");
    oval(x + 2, v + 2, 4, 5, ink2);
    dot(x + 3, v + 2, milk);
    for (let j = 0; j < 8; j++) {
      const w = 22 + Math.floor(j * 0.9), z = y - 4 + j * 4;
      frame(x - w, z, 2 * w + 1, 5, "#998789");
      b(x - w + 1, z + 1, 2 * w - 1, 2, "#dac9aa");
      b(x - w + 2, z + 1, w + 7, 1, "#ffefc8");
      for (const d of [-1, 1]) frame(x + w * d - 2, z - 2, 5, 6, jade2[3]);
    }
    for (const d of [-1, 1]) {
      bush(x + d * 58, y + 4, 11, forest, true);
      bush(x + d * 49, y + 7, 7, orchard);
      rock(x + d * 65, y + 8, 5);
      bush(x + d * 73, y + 7, 8, sakura);
      lantern(x + d * 38, y + 22);
    }
  }
  shrine(720, 112);
  function gate2(x, y) {
    for (const d of [-1, 1]) {
      const u = x + d * 46;
      oval(u, y, 12, 4, "#958744");
      pillar(u, y, 69);
      bush(u + d * 7, y + 3, 6, forest, true);
      rock(u - d * 6, y + 3, 4);
      bell(x + d * 34, y - 49);
    }
    frame(x - 61, y - 57, 123, 7, red2[2]);
    b(x - 60, y - 56, 121, 3, red2[4]);
    b(x - 60, y - 56, 121, 1, red2[6]);
    for (let j = -68; j <= 68; j++) {
      const v = y - 74 - Math.floor(8 * (Math.abs(j) / 68) ** 6);
      b(x + j, v, 1, 10, ink2);
      b(x + j, v + 1, 1, 2, jade2[3]);
      b(x + j, v + 5, 1, 4, red2[3]);
      b(x + j, v + 5, 1, 1, straw);
    }
    frame(x - 8, y - 68, 17, 21, straw);
    frame(x - 6, y - 66, 13, 17, jade2[1]);
    for (let j = -5; j <= 5; j++) {
      const h = 1 + Math.floor(4 / (1 + Math.abs(j) * 0.89));
      b(x - Math.floor(h / 2), y - 58 + j, h, 1, straw);
    }
    for (let j = -32; j <= 32; j++) {
      const v = y - 45 - Math.round(6 * (j / 32) ** 2);
      b(x + j, v, 1, 2, oak);
      dot(x + j, v, j % 3 ? straw : sun);
      if (j % 11 === 0)
        for (let k = 0; k < 6; k++)
          b(x + j + (k % 4 > 1 ? 1 : 0), v + 2 + k, 2, 1, milk);
    }
  }
  gate2(556, 209);
  for (const [x, y, p] of [
    [487, 250, forest],
    [554, 274, pine],
    [651, 243, sakura],
    [790, 240, plum],
    [881, 225, sakura],
    [931, 258, sakura]
  ]) {
    tree(x, y, 23 + rand(6), p);
    bush(x - 15, y + 1, 7, forest, true);
    bush(x + 16, y + 2, 9, orchard);
    rock(x + 8, y + 5, 5);
  }
  for (let x = 488; x < 987; x += 25 + rand(13)) {
    if (Math.abs(x - 720) < 43) continue;
    tree(x, 302 + rand(8), 20 + rand(7), rand(2) ? sakura : pine);
  }
  for (let i2 = 0; i2 < 1450; i2++) {
    const x = 483 + rand(473), y = rand(269), col = a[y * W + x];
    if (sakura.includes(col) || plum.includes(col)) {
      b(x, y, 2, 1, sakura[5]);
      dot(x + 1, y - 1, sakura[6]);
      if (rand(2)) dot(x + 2, y + 1, sakura[3]);
    } else if (i2 % 3 === 0 && y > 100 && rand(2)) {
      b(x, y, 2, 1, sakura[4]);
      dot(x + 1, y - 1, sakura[6]);
    }
  }
  paintSouth({
    dot,
    b,
    oval,
    bloom,
    bush,
    tree,
    tuft,
    rand,
    forest,
    pine,
    orchard,
    ink: ink2
  });
  for (const [start, end] of [
    [-6, 204],
    [273, 375],
    [433, 683],
    [755, 966]
  ]) {
    for (let x = start; x < end; x += 10 + rand(5)) {
      const pink = x > 479 && rand(3) === 0;
      bush(
        x,
        276 + rand(5),
        10 + rand(4),
        pink ? sakura : rand(2) ? forest : pine,
        !pink && rand(3) === 0
      );
    }
    for (let x = start; x < end; x += 17 + rand(6)) {
      bush(x + 3, 279 + rand(4), 5 + rand(4), rand(3) ? forest : orchard, true);
      if (rand(2)) rock(x + 8, 279 + rand(4), 4 + rand(3));
    }
  }
  for (const [x, y, r, p] of [
    [37, 279, 16, pine],
    [173, 284, 13, forest],
    [289, 281, 14, orchard],
    [457, 282, 18, forest],
    [604, 278, 15, plum],
    [670, 283, 12, sakura],
    [769, 282, 15, sakura],
    [927, 283, 18, plum]
  ]) {
    tree(x, y, r, p);
    bush(x - 10, y + 2, 6, forest, true);
  }
  return a;
}
function drawLines(c, lines, left = 0, top = 0, right = W, bottom = H) {
  for (const [color, rects] of lines) {
    c.fillStyle = color;
    for (let i2 = 0; i2 < rects.length; i2 += 4) {
      const x = rects[i2], y = rects[i2 + 1];
      if (x >= right || y >= bottom || x + rects[i2 + 2] <= left || y + rects[i2 + 3] <= top)
        continue;
      c.fillRect(x, y, rects[i2 + 2], rects[i2 + 3]);
    }
  }
}
function compressLines(a) {
  const lines = /* @__PURE__ */ new Map();
  let previous = /* @__PURE__ */ new Map();
  for (let y = 0; y < H; y++) {
    const next = /* @__PURE__ */ new Map();
    for (let x = 0; x < W; ) {
      const color = a[y * W + x];
      let end = x + 1;
      while (end < W && a[y * W + end] === color) end++;
      if (!lines.has(color)) lines.set(color, []);
      const rects = lines.get(color), key = x * (W + 1) + end;
      const earlier = previous.get(key);
      if (earlier !== void 0 && a[(y - 1) * W + x] === color) {
        rects[earlier + 3]++;
        next.set(key, earlier);
      } else {
        next.set(key, rects.length);
        rects.push(x, y, end - x, 1);
      }
      x = end;
    }
    previous = next;
  }
  return lines;
}
function buildBackground(c) {
  const a = makeTown();
  try {
    const native = globalThis.wx || globalThis.tt;
    const layer = typeof OffscreenCanvas === "function" ? new OffscreenCanvas(W, H) : native?.createOffscreenCanvas?.({ type: "2d", width: W, height: H });
    if (layer && layer !== c.canvas && typeof c.drawImage === "function") {
      layer.width = W;
      layer.height = H;
      const ctx = layer.getContext("2d");
      if (ctx && ctx !== c) {
        if (typeof ctx.createImageData === "function" && typeof ctx.putImageData === "function") {
          const data2 = ctx.createImageData(W, H);
          const palette = /* @__PURE__ */ new Map();
          for (let i2 = 0; i2 < a.length; i2++) {
            const color = a[i2];
            if (!palette.has(color))
              palette.set(color, parseInt(color.slice(1), 16));
            const v = palette.get(color);
            data2.data[4 * i2] = v >>> 16;
            data2.data[4 * i2 + 1] = v >>> 8 & 255;
            data2.data[4 * i2 + 2] = v & 255;
            data2.data[4 * i2 + 3] = 255;
          }
          ctx.putImageData(data2, 0, 0);
        } else drawLines(ctx, compressLines(a));
        return { layer };
      }
    }
  } catch {
  }
  return { lines: compressLines(a) };
}
var background;
function paintQuestWorld(c, time = 0, camera = {}) {
  const left = (camera.x || 0) * 0.5, top = (camera.y || 0) * 0.5;
  const sx = Math.floor(left), sy = Math.floor(top);
  const width = camera.overview ? W : townW, height = camera.overview ? H : townH;
  if (!background) background = buildBackground(c);
  c.save();
  c.scale(2, 2);
  if (left || top) c.translate(-left, -top);
  c.imageSmoothingEnabled = false;
  if (background.layer) {
    try {
      c.drawImage(
        background.layer,
        sx,
        sy,
        Math.ceil(left + width) - sx,
        Math.ceil(top + height) - sy,
        sx,
        sy,
        Math.ceil(left + width) - sx,
        Math.ceil(top + height) - sy
      );
    } catch {
      background = { lines: compressLines(makeTown()) };
    }
  }
  if (background.lines)
    drawLines(c, background.lines, left, top, left + width, top + height);
  const tick = Math.floor(time * 9);
  c.fillStyle = "#d7ffff";
  for (let i2 = 0; i2 < 26; i2++) {
    const x = 389 + i2 * 13 % 23, y = (i2 * 49 + tick) % 270;
    if (y < 145 || y > 205) c.fillRect(x, y, 2 + (i2 + tick) % 4, 1);
  }
  for (let i2 = 0; i2 < 6; i2++) {
    const x = 217 + i2 * 13 % 46, y = 97 + i2 * 9 % 11, shine = (tick + 3 * i2) % 16;
    if (shine < 7) c.fillRect(x - 1, y, 3, 1);
    if (shine < 4) c.fillRect(x, y - 2, 1, 5);
  }
  if (left + width > townW && top < townH) {
    for (let i2 = 0; i2 < 57; i2++) {
      const t = tick * 0.22 + i2 * 7.4;
      const x = 484 + (i2 * 139 + Math.floor(9 * sin(t * 0.26) + 0.5 * t)) % 464;
      const y = (i2 * 41 + Math.floor(t * 1.92)) % townH;
      if (x < left || x >= left + width || y < top || y >= top + height)
        continue;
      c.fillStyle = "#ff93a1";
      c.fillRect(x, y, 2, 1);
      c.fillStyle = "#ffe1d4";
      c.fillRect(x + Math.round(sin(t * 0.7)), y - 1, 2, 1);
    }
  }
  c.restore();
}

// src/ai/questBiomes.js
var W2 = 960;
var H2 = 540;
var { sin: sin2, cos, abs, floor, round, min, max, sqrt } = Math;
var ink3 = "#152544";
var deep = "#203963";
var shade = "#3e5482";
var white = "#fffef4";
var snow = "#dcf5ff";
var ice = "#94cef7";
var gold = "#ffb756";
var cream = "#fff39e";
var rust = "#913d42";
var brass = "#d47846";
var aqua = "#72fff7";
var jade = "#28b8c6";
var pearls = [
  ink3,
  "#674479",
  "#b14c84",
  "#ec7387",
  "#ffa574",
  "#ffdf9c",
  white
];
var glass = [
  ink3,
  "#333d95",
  "#4659c9",
  "#3e9afa",
  "#42dafb",
  "#90fff4",
  white
];
var amethyst = [
  ink3,
  "#4e3196",
  "#8246cd",
  "#bb63ed",
  "#f199f8",
  "#ffe1fd",
  white
];
function rng(seed) {
  let state = 287012;
  for (const ch of String(seed))
    state = Math.imul(state ^ ch.charCodeAt(0), 16777619) >>> 0;
  return (n) => {
    state = Math.imul(state, 1664525) + 1013904223 >>> 0;
    return floor(state / 4294967296 * n);
  };
}
function plan(theme, seed) {
  const sea = theme === "ocean", rand = rng(theme + ":" + seed), props = [], walls = [];
  const place = (kind, x, y, w, h, jx = 12, jy = 6) => {
    x += rand(2 * jx + 1) - jx;
    y += rand(2 * jy + 1) - jy;
    if ((kind === "fir" || kind === "fan") && props.some((q) => abs(q.x - x) < q.w + w + 6 && abs(q.y - y) < 50))
      return;
    props.push({ kind, x, y, w });
    walls.push([x - w, y - h, x + w, y + 3].map((n) => n * 2));
  };
  const lane = 446 + rand(86), phase = rand(628) / 100;
  if (sea) {
    place("palace", 98, 112, 57, 65, 15);
    place("pearl", 250, 107, 32, 32, 7);
    place("turret", 378, 103, 37, 53, 20);
    place("ruin", 555, 110, 52, 52, 24);
    place("temple", 742, 112, 75, 69);
    place("reef", 885, 95, 26, 39, 14);
  } else {
    place("lodge", 91, 112, 53, 62);
    place("snowman", 244, 106, 19, 21, 11);
    place("cabin", 366, 110, 46, 60, 16);
    place("copse", 521, 105, 29, 35, 27);
    place("temple", 714, 116, 83, 78, 21);
    place("icefall", 875, 101, 48, 58, 14);
  }
  const swap = rand(2);
  place(sea ? "reef" : "copse", 62, 250, 31, 33, 15);
  place(sea ? "pillar" : "beacon", 160, 234, 14, 24, 20);
  place(
    sea ? swap ? "clam" : "ruin" : swap ? "lake" : "copse",
    337,
    270,
    53,
    42,
    14
  );
  place(sea ? "wreck" : "lake", 578, rand(2) ? 274 : 320, 62, 46, 17);
  place(sea ? "reef" : "copse", 870, 253, 39, 32, 30);
  place(sea ? "ruin" : "icefall", 103, 347, 48, 50, 17);
  place(sea ? "turret" : "cabin", 326, 346, 38, 51, 11);
  place(sea ? "clam" : "copse", 842, 346, 42, 33, 24);
  place(sea ? "reef" : "copse", 71, 482, 29, 36, 18);
  place(sea ? "pearl" : "snowman", 330, 485, 31, 31, 17);
  place(sea ? "pillar" : "beacon", 554, 460, 14, 22, 30);
  place(sea ? "reef" : "copse", 657, 495, 27, 31, 8);
  place(sea ? "ruin" : "lake", 851, 493, 53, 42, 20);
  for (const [x, y] of [
    [lane, 101],
    [226, 303],
    [731, 260],
    [721, 479],
    [444, 488]
  ]) {
    const d = rand(2) ? 1 : -1;
    place(sea ? "fan" : "fir", x + d * 45, y, 14, 24, 8, 9);
  }
  return {
    sea,
    seed,
    phase,
    lane,
    props: props.sort((a, b) => a.y - b.y),
    walls
  };
}
function biomeWalls(theme = "ocean", seed = 0) {
  return plan(theme, seed).walls;
}
function raster({ sea, seed, phase, lane, props }) {
  const rand = rng("terrain" + seed), pixels = new Array(W2 * H2);
  function box(x, y, w, h, c) {
    const l = max(0, round(x)), r = min(W2, round(x) + round(w)), t = max(0, round(y)), b = min(H2, round(y) + round(h));
    if (l >= r) return;
    for (let v = t; v < b; v++) pixels.fill(c, v * W2 + l, v * W2 + r);
  }
  function dot(x, y, c) {
    x = round(x);
    y = round(y);
    if (x >= 0 && x < W2 && y >= 0 && y < H2) pixels[y * W2 + x] = c;
  }
  function frame(x, y, w, h, c, e = ink3) {
    box(x, y, w, h, e);
    box(x + 1, y + 1, w - 2, h - 2, c);
  }
  function oval(x, y, w, h, c) {
    for (let j = -h; j <= h; j++) {
      const r = round(w * sqrt(1 - j * j / (h * h)));
      box(x - r, y + j, 2 * r + 1, 1, c);
    }
  }
  function line(x, y, u, v, r, c) {
    const n = max(1, abs(round(u - x)), abs(round(v - y)));
    for (let k = 0; k <= n; k++)
      box(
        x + (u - x) * k / n - r,
        y + (v - y) * k / n - r,
        1 + 2 * r,
        1 + 2 * r,
        c
      );
  }
  function sparkle2(x, y, c = white) {
    box(x - 2, y, 5, 1, c);
    box(x, y - 3, 1, 7, c);
  }
  const slopes = sea ? [
    "#f9df9c",
    "#f2d593",
    "#edd097",
    "#dfc894",
    "#b2d8a2",
    "#85d4b6",
    "#4bcbbb",
    "#30b3bd",
    "#2198b1",
    "#1e7ea9",
    "#226298",
    "#244a83",
    "#243e79"
  ] : [
    "#fff9ee",
    "#fff4df",
    "#f8ebdc",
    "#e6dbdb",
    "#e4f2fa",
    "#f5fdff",
    "#e9faff",
    "#d9efff",
    "#cae6fc",
    "#b7dbfa",
    "#abe0fa",
    "#8fbdeb",
    "#7ca2dd"
  ];
  const north = [], south = [];
  for (let x = 0; x < W2; x++) {
    north.push(167 + 10 * sin2(x * 0.025 + phase) + 4 * sin2(0.061 * x));
    south.push(407 + 13 * sin2(x * 0.019 - phase) + 4 * sin2(0.115 * x));
  }
  for (let y = 0; y < H2; y++) {
    const a = 235 + 16 * sin2(y * 0.032 + phase), b = 733 + 14 * cos(y * 0.042 + phase), c = lane + 11 * sin2(y * 0.039);
    for (let x = 0; x < W2; x++) {
      const distance4 = min(
        abs(y - north[x]),
        abs(y - south[x]),
        abs(x - a) + 3,
        abs(x - b) + 3,
        abs(x - c) + 7,
        // A shallow marine channel loops between the wreck and royal vault.
        sea ? abs(y - 300 - 28 * sin2(0.011 * x + phase)) + max(0, 346 - x, x - 780) + 14 : Infinity
      );
      const wave = cos(0.07 * x + 0.12 * y + phase) + sin2(0.12 * x - 0.07 * y) + 0.68 * sin2(0.16 * y + 0.11 * x);
      const swell = sin2(0.026 * x + phase) * cos(0.043 * y);
      let z = distance4 + wave * 2 + swell * 10;
      let shade3 = z < 23 ? 1 + round(0.5 * wave) : z < 26 ? 3 : z < 30 ? 4 : z < 36 ? 5 : 6 + floor(min(6, (z - 35) / 12) + wave * 0.5);
      if (y < 41 || x < 14 || x > 950 || y > 527) shade3 += 2;
      pixels[y * W2 + x] = slopes[max(0, min(12, shade3))];
    }
  }
  for (let i2 = 0; i2 < 7800; i2++) {
    const x = rand(W2), y = rand(H2), v = slopes.indexOf(pixels[W2 * y + x]);
    if (v < 0) continue;
    const light = slopes[max(0, v - 2)], dark = slopes[min(12, v + 1)];
    box(x, y, rand(3) + 1, 1, rand(2) ? dark : light);
    if (rand(3) === 0) {
      dot(x + 2, y - 2, light);
      dot(x - 2, y + 1, dark);
    }
    if (v < 4 && i2 % 11 === 0) {
      oval(x, y, 3, 1, sea ? "#ceab7c" : "#ccc6ce");
      box(x - 2, y - 1, 4, 2, sea ? "#ffe8ad" : snow);
      dot(x - 1, y - 1, white);
    }
    if (v > 6 && i2 % 7 === 0) {
      if (sea) {
        for (let j = -1; j <= 1; j++) {
          line(x, y, x + 3 * j, y - 3 - rand(3), 0, "#16898e");
          dot(x + j * 3, y - 5, "#7fecaa");
        }
      } else {
        box(x - 2, y, 6, 2, "#9dc6ec");
        oval(x, y - 1, 3, 1, white);
      }
    }
  }
  if (sea) {
    for (let k = 0; k < 380; k++) {
      const x = rand(W2), y = rand(H2), q = rand(6), len = 7 + rand(35);
      for (let j = 0; j < len; j++) {
        const u = x + j, v = y + round(2 * sin2(q + 0.23 * j) + 3 * cos(0.13 * j));
        if (u >= W2 || v < 0 || v >= H2) continue;
        const z = slopes.indexOf(pixels[v * W2 + u]);
        if (z < 0 || z > 10) continue;
        if (j > len * 0.75 && rand(2)) continue;
        dot(u, v, z < 4 ? "#ffe9ae" : slopes[max(4, z - 2)]);
        if (j === round(len * 0.38))
          box(u - 1, v - 1, 4, 1, z < 4 ? cream : "#77e4e2");
      }
    }
  } else {
    for (const route of [north, south]) {
      for (let u = 35; u < 920; u += 36 + rand(80)) {
        const count2 = 3 + rand(6);
        for (let j = 0; j < count2; j++) {
          const x = u + j * 6;
          if (x >= W2) break;
          const y = round(
            route[x] + (j % 2 === 0 ? 2 : -2) + 4 * sin2(0.12 * x)
          );
          box(x, y, 3, 2, "#e4cebb");
          box(x + 1, y + 2, 3, 1, white);
          dot(x - 1, y + 1, "#c4b1ae");
        }
      }
    }
  }
  function rock(x, y, r) {
    oval(x + 2, y, r + 3, floor(r * 0.48), sea ? "#216c96" : "#80aee1");
    oval(x, y - 3, r, floor(r * 0.72), ink3);
    oval(x, y - 4, r - 1, floor(r * 0.67), sea ? "#3c498c" : "#56618d");
    oval(
      x - 1,
      y - 6,
      r - 2,
      max(1, floor(r * 0.51)),
      sea ? "#4775ae" : "#7193bf"
    );
    if (!sea) {
      oval(x - 1, y - 8, r - 1, max(2, floor(r * 0.45)), snow);
      oval(x - 2, y - 9, r - 3, max(1, floor(r * 0.35)), white);
    }
    for (let j = 0; j < 4; j++) {
      const u = x + rand(r) - floor(r * 0.5);
      box(u, y - 6 - rand(r * 0.35), rand(4) + 1, 1, sea ? jade : ice);
    }
  }
  function prism(x, y, w, h, p = glass, slant = 0) {
    for (let j = 0; j < h; j++) {
      const radius = max(
        0,
        min(w, round((h - 1 - j) * w / (h * 0.31)), round(w * 0.76 + j))
      );
      const u = x + round(j / h * slant);
      box(u - radius - 1, y - j, 2 * radius + 3, 1, p[0]);
      if (j) {
        box(u - radius, y - j, 2 * radius + 1, 1, p[j > h * 0.66 ? 4 : 2]);
        box(u - radius, y - j, radius, 1, p[j > h * 0.66 ? 5 : 3]);
        box(u - radius, y - j, 1, 1, p[5]);
        dot(u + round(radius * 0.35), y - j, p[j > h * 0.66 ? 6 : 4]);
        if (j > h * 0.51 && j < h * 0.56) dot(u - radius + 1, y - j, white);
      }
    }
    sparkle2(x + slant - 1, y - h + 3);
  }
  function kelp(x, y, h) {
    for (let i2 = -2; i2 <= 2; i2++) {
      const k = h - rand(max(1, floor(h * 0.55))), a = rand(6);
      for (let j = 0; j < k; j++) {
        const u = x + round(i2 * j * 0.22 + 2 * sin2(j * 0.25 + a));
        box(u - 1, y - j, 4, 1, "#164967");
        box(u, y - j, 2, 1, j > k * 0.7 ? "#42e7b6" : "#139e8b");
        if (j % 6 === 2)
          line(u, y - j, u + (j % 12 === 2 ? 3 : -3), y - j - 3, 1, "#42d6a6");
        dot(u - 1, y - j, "#6df6ad");
      }
    }
  }
  const fanColors = [
    ["#632659", "#be315c", "#ff6b61", "#ffb77e"],
    ["#492d7a", "#9240ae", "#ec64c1", "#ffc6df"],
    ["#723457", "#d86838", "#ffaa37", "#fff399"]
  ];
  function coral(x, y, h, p = fanColors[rand(3)]) {
    const branches = [];
    function sprout(u, v, size2, angle, n) {
      const dx = round(sin2(angle) * size2), dy = round(cos(angle) * size2);
      branches.push([u, v, u + dx, v - dy, n]);
      if (!n) return;
      sprout(
        u + dx,
        v - dy,
        size2 * 0.72,
        angle * 0.6 - 0.38 - rand(6) * 0.08,
        n - 1
      );
      sprout(
        u + dx,
        v - dy,
        size2 * 0.73,
        angle * 0.6 + 0.38 + rand(6) * 0.07,
        n - 1
      );
    }
    sprout(x, y, h * 0.38, -0.19, 3);
    sprout(x + 1, y, h * 0.32, 0.78, 2);
    sprout(x - 1, y - 3, h * 0.34, -0.94, 2);
    for (let k = 0; k < 3; k++) {
      for (const [u, v, a, b, n] of branches) {
        line(u, v, a, b, (n === 3 ? 3 : 2) - k, p[k]);
        if (k === 2) {
          dot(a - 1, b, p[3]);
          dot(a, b - 1, p[3]);
        }
      }
    }
  }
  function polyps(x, y) {
    for (let i2 = -2; i2 <= 2; i2++) {
      const h = 6 + rand(10), u = x + i2 * 4;
      frame(u - 2, y - h, 6, h, "#be54ac");
      box(u - 1, y - h, 1, h - 2, "#f683cd");
      oval(u, y - h, 3, 2, "#ff93b4");
      oval(u, y - h, 2, 1, "#6f387c");
      dot(u - 2, y - h - 1, cream);
    }
  }
  function reef(x, y, r) {
    oval(x, y + 1, r, 9, "#235f8d");
    kelp(x - r * 0.44, y - 3, 32);
    kelp(x + r * 0.61, y, 25);
    rock(x + 4, y - 3, 18);
    rock(x - 11, y, 11);
    coral(x + 4, y - 6, min(r + 6, 44));
    polyps(x - 12, y + 2);
    rock(x + 13, y + 5, 7);
    coral(x + 16, y + 5, 21, fanColors[2]);
  }
  function holly(x, y, r = 7) {
    oval(x, y, r + 3, 4, "#8cb1dc");
    for (const [dx, dy] of [
      [-4, -3],
      [4, -3],
      [0, -8]
    ]) {
      const u = x + dx, v = y + dy;
      oval(u, v, r, r - 2, deep);
      oval(u, v - 1, r - 1, r - 3, "#178278");
      oval(u - 1, v - 3, r - 2, r - 4, snow);
      oval(u - 2, v - 4, r - 4, r - 5, white);
    }
    for (let i2 = 0; i2 < 7; i2++) {
      const u = x - 6 + rand(13), v = y - 2 - rand(9);
      box(u, v, 2, 2, "#b82b47");
      dot(u, v, "#ff8361");
    }
  }
  function fence(x, y, n) {
    frame(x, y - 5, 12 * n + 2, 6, rust);
    box(x + 1, y - 4, 12 * n, 2, brass);
    box(x + 1, y - 6, 12 * n, 2, snow);
    for (let i2 = 0; i2 <= n; i2++) {
      const u = x + i2 * 12;
      frame(u - 3, y - 10, 7, 14, rust);
      box(u - 2, y - 8, 2, 10, brass);
      oval(u, y - 10, 4, 2, snow);
      box(u - 2, y - 12, 4, 2, white);
      dot(u, y - 3, gold);
    }
  }
  function fir(x, y, h) {
    const r = floor(h * 0.34);
    oval(x + 3, y, r + 2, 6, "#91bde6");
    frame(x - 4, y - 20, 9, 21, "#764746");
    box(x - 3, y - 12, 2, 10, "#bb754b");
    box(x - 4, y - 1, 9, 1, snow);
    for (let layer = 0; layer < 4; layer++) {
      const radius = round(r * (1 - layer * 0.16)), base = y - 9 - round(layer * h * 0.155);
      for (let i2 = -radius; i2 <= radius; i2++) {
        const edge = abs(i2) / radius;
        const bottom = base - round(edge * 5) + round(2 * sin2(i2 * 0.69 + layer));
        const height = round((1 - edge) * h * 0.39) + 3;
        const v = bottom - height;
        box(x + i2, v - 2, 1, height + 4, ink3);
        box(x + i2, v, 1, height + 1, "#1a4a60");
        box(x + i2, v, 1, height - 1, "#21647a");
        if (i2 % 3) box(x + i2, v, 1, height - 3, "#298796");
        const cap = round(height * 0.63) + round(1.5 * sin2(i2 * 0.39));
        box(x + i2, v - 1, 1, cap + 2, "#76a9dd");
        box(x + i2, v - 2, 1, cap, i2 < radius * 0.26 ? snow : ice);
        if (i2 < 0 || edge > 0.78) box(x + i2, v - 1, 1, max(2, cap - 3), white);
        if (i2 % 7 === 0) box(x + i2, v + cap, 1, 3, ice);
      }
    }
  }
  function copse(x, y, r) {
    fir(x - 13, y - 5, 53);
    fir(x + 9, y, 68);
    fir(x - 4, y + 3, 41);
    rock(x + 18, y + 4, 8);
    rock(x - 19, y + 4, 6);
  }
  function shine(x, y, r, p) {
    oval(x, y, r + 1, r + 1, ink3);
    oval(x, y, r, r, p[2]);
    oval(x - 1, y - 1, r - 1, r - 1, p[4]);
    oval(x - 2, y - 2, r - 3, r - 3, p[5]);
    box(x - 4, y - 4, 3, 2, white);
    dot(x, y - 5, white);
  }
  function clam(x, y, r) {
    oval(x, y, r + 6, 10, "#276b9e");
    for (let i2 = -4; i2 <= 4; i2++) {
      const u = x + round(sin2(i2 * 0.32) * r * 0.8), v = y - round(16 + cos(i2 * 0.32) * r * 0.7);
      for (let j = 0; j < 4; j++) {
        line(x, y - 7, u, v, 7 - j, pearls[j + 1]);
        oval(u, v, 9 - j, 10 - j, pearls[j + 1]);
      }
      line(x, y - 9, u - 2, v - 4, 1, pearls[5]);
    }
    oval(x, y - 7, r, 10, ink3);
    oval(x, y - 6, r - 2, 8, "#8c3e7e");
    oval(x, y - 4, r - 5, 6, "#e77c91");
    shine(x, y - 17, 13, [ink3, ink3, "#876acc", ice, "#c0fdff", "#ffebef"]);
    sparkle2(x - 7, y - 22);
    for (let i2 = -3; i2 <= 3; i2++) {
      const u = x + round(i2 * r / 4), v = y + 4 - round(i2 * i2 * 0.69);
      oval(u, v, 6, 4, "#913e6c");
      oval(u, v - 1, 6, 3, "#ef887b");
      box(u - 3, v - 3, 7, 1, "#ffe8b5");
    }
    kelp(x + r + 2, y + 4, 18);
    coral(x - r, y + 4, 17);
  }
  function column(x, y, h, r = 7) {
    frame(x - r, y - h, 2 * r + 1, h, shade);
    box(x - r + 1, y - h + 2, r + 3, h - 4, sea ? "#79b9c7" : ice);
    for (let u = x - r + 2; u < x + r - 1; u += 4) {
      box(u, y - h + 4, 1, h - 8, deep);
      box(u + 1, y - h + 4, 1, h - 8, snow);
    }
    for (const j of [y - h, y - 6]) {
      frame(x - r - 3, j - 1, 2 * r + 7, 8, shade);
      box(x - r - 2, j, 2 * r + 5, 2, sea ? cream : snow);
      box(x - r - 1, j + 2, 2 * r + 3, 2, sea ? brass : ice);
      box(x - 1, j + 1, 3, 3, sea ? aqua : white);
    }
  }
  function arch(x, y, r, h, color) {
    const v = y - h + r;
    for (let i2 = 0; i2 < 4; i2++) {
      const c = [ink3, sea ? gold : ice, sea ? cream : snow, color][i2];
      oval(x, v, r - i2, r - i2, c);
      box(x - r + i2, v, 2 * r - 2 * i2 + 1, y - v + 1, c);
    }
  }
  function steps(x, y, r) {
    for (let j = 0; j < 4; j++) {
      const w = r + j * 2;
      frame(x - w, y + 3 * j, w * 2 + 1, 5, shade);
      box(x - w + 1, y + 3 * j + 1, w * 2 - 1, 2, sea ? "#9bcacb" : "#b6d9fd");
      box(x - w + 1, y + 3 * j + 1, w + 6, 1, sea ? cream : white);
    }
  }
  function dome(x, y, r, h, p) {
    for (let i2 = -r; i2 <= r; i2++) {
      const t = i2 / r, k = round(h * sqrt(1 - t * t));
      box(x + i2, y - k - 3, 1, k + 4, ink3);
      box(x + i2, y - k - 1, 1, 1, cream);
      for (let j = 0; j < k; j++) {
        const v = j / (k + 1), stripe = abs(sin2(3 * Math.PI * t * (1 + v * v * 0.36))) < 0.15;
        let color = p[round(max(1, min(5, 2.6 + v * 1.6 - t - abs(t))))];
        if (j % 7 === 0) color = p[2];
        if (j % 7 === 1 && i2 % 5 !== 0)
          color = p[round(max(2, min(5, 3.6 + v * 1.6 - t - abs(t))))];
        if ((i2 + j) % 13 === 0 && t < -0.16 && v > 0.43) color = p[5];
        if (stripe) color = t > 0.6 ? brass : gold;
        if (stripe && j % 7 === 0) color = cream;
        dot(x + i2, y - j, color);
      }
    }
    frame(x - r - 3, y, 2 * r + 7, 7, brass);
    box(x - r - 2, y + 1, 2 * r + 5, 2, cream);
    for (let i2 = -r + 3; i2 <= r - 3; i2 += 6)
      frame(x + i2 - 1, y + 2, 4, 4, jade);
    box(x - 1, y - h - 11, 3, 11, gold);
    prism(x, y - h - 3, 3, 11, p);
  }
  function palace(x, y, w) {
    const r = w >= 50 ? 33 : 26;
    oval(x, y, w + 7, 13, "#245f8d");
    for (const d of [-1, 1]) {
      const u = x + d * (w - 10);
      column(u, y - 4, 49, 10);
      dome(u, y - 55, 12, 18, amethyst);
      prism(u + d * 14, y, 7, 36, glass, d * 7);
      kelp(u + d * 16, y + 4, 25);
    }
    frame(x - r, y - 47, 2 * r + 1, 48, "#5689ac");
    for (let j = 0; j < 6; j++) {
      for (let i2 = -r + 2 + j % 2 * 3; i2 < r - 6; i2 += 9) {
        box(x + i2, y - 42 + j * 7, 8, 6, "#7bbcd1");
        box(x + i2, y - 42 + j * 7, 7, 1, snow);
      }
    }
    for (const d of [-1, 1]) {
      column(x + d * (r - 2), y, 45, 4);
      arch(x + 18 * d, y - 12, 5, 21, "#32f8ef");
    }
    arch(x, y, 13, 34, "#292367");
    for (let j = -8; j <= 8; j += 4) box(x + j, y - 19, 3, 20, "#5945a2");
    for (let j = -1; j <= 1; j++) box(x + j * 5 - 1, y - 14, 3, 2, gold);
    dome(x, y - 49, r + 4, r - 3, w > 50 ? glass : amethyst);
    shine(x, y - 43, 6, pearls);
    steps(x, y - 2, 14);
    for (const d of [-1, 1]) {
      const u = x + d * (r - 4);
      prism(u, y + 3, 5, 13, amethyst, d * 2);
      rock(u + 4 * d, y + 5, 5);
      for (let j = 0; j < 7; j++) {
        const v = x + d * (20 + j * 3);
        dot(v, y - 44 + round(3 * sin2(j * 0.5)), cream);
        if (j % 2) box(v, y - 43 + round(3 * sin2(j * 0.5)), 1, 2, aqua);
      }
    }
    coral(x - w + 2, y + 3, 20);
    polyps(x + w - 7, y + 2);
  }
  function ruin(x, y, r) {
    for (let i2 = -1; i2 <= 1; i2++) {
      const u = x + i2 * (r - 12);
      column(u, y - i2 * 3, i2 === 0 ? 22 : 42 + rand(13));
      kelp(u + 7, y + 1, 21);
      rock(u - 6, y + 2, 7);
    }
    for (let j = 0; j < 5; j++)
      frame(x - 21 + j * 10, y - 7 + j, 11, 8, j % 2 ? shade : "#75b4c6");
    polyps(x - 25, y + 3);
    coral(x + 17, y + 1, 27);
  }
  function temple(x, y, r) {
    oval(x, y, r + 6, 12, sea ? "#1c668c" : "#649ace");
    for (const d of [-1, 1]) {
      const u = x + d * (r - 14);
      prism(u + d * 11, y - 7, 14, 66, sea ? amethyst : glass, d * 11);
      prism(u, y - 22, 13, 80, glass, -d * 4);
      column(u, y, 48, 9);
      if (sea) coral(u, y + 2, 27);
      else fir(u + d * 10, y, 56);
    }
    frame(x - 51, y - 61, 103, 62, deep);
    for (let i2 = -4; i2 <= 4; i2++) arch(x + 11 * i2, y - 10, 5, 43, jade);
    for (const d of [-1, 1]) {
      column(x + d * 45, y, 62, 7);
      column(x + d * 23, y, 62, 7);
    }
    arch(x, y, 20, 53, "#242060");
    arch(x, y, 14, 45, sea ? "#174493" : "#2e64b7");
    prism(x, y - 10, 7, 26, sea ? amethyst : glass);
    for (let j = 0; j <= 39; j++) {
      const w = 58 - round(j * 1.47);
      box(x - w, y - 57 - j, 2 * w + 1, 1, ink3);
      box(x - w + 3, y - 57 - j, 2 * w - 5, 1, sea ? "#437498" : "#677ab0");
      for (const d of [-1, 1])
        box(x + d * w - 2, y - 58 - j, 5, 3, sea ? gold : white);
    }
    frame(x - 59, y - 61, 119, 7, shade);
    box(x - 58, y - 60, 117, 2, sea ? cream : white);
    for (let i2 = -48; i2 <= 48; i2 += 8)
      box(x + i2, y - 57, 4, 2, sea ? gold : ice);
    shine(x, y - 74, 10, sea ? pearls : glass);
    sparkle2(x - 3, y - 77);
    steps(x, y - 4, 24);
  }
  function wreck(x, y) {
    oval(x, y, 65, 11, "#24638a");
    line(x - 5, y, x + 9, y - 73, 3, ink3);
    line(x - 5, y, x + 9, y - 73, 2, brass);
    for (let j = 0; j < 32; j++) {
      const u = x + 7 - round(j * 0.2), h = 29 - round(6 * sin2(j * 0.098)) - j % 3;
      box(u, y - 63 + j, h, 1, j < 26 ? cream : "#deb385");
      box(u + 7, y - 63 + j, 3, 1, rust);
    }
    line(x - 52, y - 23, x + 8, y - 71, 0, ink3);
    for (let j = 0; j <= 26; j++) {
      const w = 43 + round(0.66 * j), v = y - j;
      box(x - w, v, 2 * w + 1, 1, ink3);
      if (j % 6)
        box(x - w + 2, v, 2 * w - 3, 1, j % 6 === 5 ? brass : "#a95845");
    }
    for (let i2 = -3; i2 <= 3; i2++) {
      oval(x + i2 * 13, y - 14, 5, 5, gold);
      oval(x + i2 * 13, y - 14, 4, 4, ink3);
    }
    coral(x - 34, y, 31);
    kelp(x + 45, y, 27);
    polyps(x + 31, y);
    rock(x + 13, y, 8);
  }
  function cabin(x, y, r) {
    oval(x + 4, y, r + 9, 12, "#88b6e6");
    frame(x - r, y - 47, r * 2 + 1, 48, rust);
    for (let j = 0; j < 8; j++) {
      const v = y - 46 + j * 6;
      frame(x - r - 2, v, r * 2 + 5, 7, "#ae5438");
      box(x - r, v + 1, r * 2, 2, "#df8748");
      for (const d of [-1, 1]) {
        oval(x + d * r, v + 3, 3, 3, ink3);
        oval(x + d * r, v + 3, 2, 2, brass);
      }
    }
    frame(x - 12, y - 34, 25, 35, "#603036");
    for (let j = -9; j <= 9; j += 4) box(x + j, y - 31, 3, 30, "#963e31");
    frame(x - 6, y - 30, 13, 11, gold);
    box(x - 4, y - 29, 8, 6, cream);
    box(x, y - 29, 1, 9, rust);
    frame(x + 5, y - 14, 5, 5, gold);
    for (const d of [-1, 1]) {
      const u = x + round(d * r * 0.57);
      frame(u - 10, y - 34, 21, 24, rust);
      frame(u - 8, y - 32, 17, 19, gold);
      box(u - 6, y - 30, 12, 10, cream);
      box(u - 1, y - 31, 3, 18, rust);
      box(u - 7, y - 24, 15, 2, rust);
      frame(u - 12, y - 13, 25, 5, brass);
      box(u - 11, y - 14, 22, 3, white);
    }
    frame(x + 22, y - 82, 13, 31, rust);
    for (let j = 0; j < 4; j++) box(x + 23, y - 79 + j * 5, 10, 2, brass);
    frame(x + 20, y - 84, 17, 6, shade);
    oval(x + 28, y - 84, 10, 3, white);
    for (let i2 = -r - 8; i2 <= r + 8; i2++) {
      const h = round((r + 8 - abs(i2)) * 0.65), v = y - 42 - h;
      box(x + i2, v - 10, 1, 13 + h, ink3);
      box(x + i2, v - 6, 1, 6 + h, "#844040");
      box(x + i2, v - 6, 1, 4 + h, i2 < 0 ? rust : "#b74b38");
      if (i2 % 5 === 0) box(x + i2, v - 5, 1, h + 3, brass);
      box(x + i2, v - 11, 1, 12, ice);
      box(x + i2, v - 11, 1, 9, snow);
      box(x + i2, v - 12, 1, 7, white);
      box(x + i2, v, 1, 3, ink3);
      if (i2 % 8 === 0) box(x + i2, v - 2, 1, 4 + rand(6), snow);
    }
    for (const d of [-1, 1]) {
      line(x + 2 * d, y - 45, x + 26 * d, y - 60, 2, ink3);
      line(x + 2 * d, y - 45, x + 26 * d, y - 60, 1, brass);
      line(x + 25 * d, y - 45, x + 25 * d, y - 59, 1, rust);
    }
    if (r > 50)
      for (const d of [-1, 1])
        for (let j = 0; j < 36; j++) {
          const u = x + d * (j + 8), v = y - 42 + round(4 * sin2(Math.PI * j / 35));
          box(u, v, 1, 2, deep);
          if (j % 5 === 0) {
            box(u - 1, v + 1, 3, 4, j % 10 ? gold : "#ff5b42");
            dot(u, v + 1, white);
          }
        }
    shine(x, y - 56, 9, pearls);
    box(x - 1, y - 63, 2, 15, rust);
    box(x - 7, y - 57, 15, 2, rust);
    if (r <= 50)
      for (let i2 = -r; i2 <= r; i2 += 7) oval(x + i2, y - 42, 7, 3, white);
    steps(x, y - 1, 14);
    rock(x - r, y + 1, 9);
    fir(x + r, y + 3, 35);
    for (const d of [-1, 1]) {
      fence(x + d * 35 - 12, y + 7, 2);
      holly(x + d * (r - 6), y + 10, 8);
    }
  }
  function lake(x, y, r) {
    for (let i2 = -r; i2 <= r; i2++) {
      const h = round(sqrt(1 - i2 * i2 / (r * r)) * 24 + 2 * sin2(0.27 * i2)), v = y - 20;
      box(x + i2, v - h - 4, 1, h * 2 + 8, white);
      box(x + i2, v - h - 1, 1, h * 2 + 3, "#769acc");
      box(x + i2, v - h + 1, 1, h * 2, ice);
      box(x + i2, v - h + 4, 1, h * 2 - 7, "#61c4ee");
      for (let j = -h + 6; j < h - 3; j++)
        if (abs((i2 + j * 1.46) % 37) < 6) dot(x + i2, v + j, "#8bdef7");
    }
    for (let i2 = 0; i2 < 15; i2++)
      box(x + rand(r) - r * 0.5, y - 30 + rand(20), rand(6) + 2, 1, snow);
    rock(x - r + 5, y - 11, 10);
    prism(x + r - 8, y - 17, 8, 31, glass, 6);
    rock(x + r - 10, y - 11, 7);
  }
  function icefall(x, y, r) {
    for (let i2 = -4; i2 <= 4; i2++)
      rock(x + i2 * 10, y - 24 - rand(19), 16 + rand(9));
    for (let i2 = -4; i2 <= 4; i2++)
      prism(x + i2 * 7, y - 29, 9, 30 + rand(32), glass, i2 * 3);
    lake(x, y, r);
    for (let i2 = -26; i2 <= 26; i2++) {
      const h = 30 + rand(8), v = y - 22 - h;
      box(
        x + i2,
        v,
        1,
        h,
        [ice, "#4594ec", "#73caff", snow][floor(abs(i2) / 4) % 4]
      );
      dot(x + i2, v, white);
      if (i2 % 5 === 0) oval(x + i2, y - 21 + rand(3), 4, 3, white);
    }
  }
  function snowman(x, y) {
    for (const [v, r] of [
      [y - 11, 16],
      [y - 29, 13]
    ]) {
      oval(x, v, r + 1, r + 1, deep);
      oval(x, v, r, r, ice);
      oval(x - 1, v - 2, r - 2, r - 2, white);
    }
    for (const d of [-1, 1]) {
      box(x + 5 * d - 1, y - 32, 3, 4, ink3);
      line(x + d * 13, y - 15, x + d * 26, y - 24, 1, rust);
    }
    for (let j = 0; j < 7; j++) box(x + j, y - 28, 1, 4 - floor(j / 2), brass);
    frame(x - 12, y - 51, 25, 11, rust);
    frame(x - 15, y - 43, 31, 5, "#f55344");
    frame(x - 14, y - 23, 29, 6, "#e04743");
    frame(x + 6, y - 22, 7, 15, "#ff674d");
    for (let j = 0; j < 3; j++) box(x + 7, y - 20 + 5 * j, 5, 2, cream);
    for (let j = 0; j < 2; j++) box(x - 1, y - 14 + j * 6, 3, 3, ink3);
  }
  function beacon(x, y) {
    frame(x - 3, y - 33, 7, 34, rust);
    frame(x - 9, y - 47, 19, 21, brass);
    box(x - 6, y - 44, 13, 14, gold);
    box(x - 4, y - 43, 7, 10, cream);
    for (const d of [-1, 1]) {
      box(x + d * 4, y - 45, 1, 16, rust);
      box(x + d * 6, y - 44, 1, 14, cream);
    }
    box(x - 7, y - 40, 15, 1, brass);
    box(x - 7, y - 43, 15, 1, white);
    frame(x - 10, y - 29, 21, 5, rust);
    box(x - 9, y - 28, 19, 1, gold);
    holly(x + 9, y + 4, 7);
    for (let i2 = 0; i2 <= 11; i2++)
      box(x - i2, y - 57 + i2, 2 * i2 + 1, 1, i2 < 8 ? white : shade);
    rock(x, y, 9);
  }
  if (!sea)
    for (let x = 0; x < W2 + 70; x += 28 + rand(32)) {
      const h = 58 + rand(29);
      for (let j = 0; j < h; j++) {
        const n = round(j * 0.87), v = 66 - h + j;
        box(x - n, v, 2 * n + 1, 1, shade);
        box(x - n + 1, v, n, 1, ice);
        if (j < h * 0.55) {
          box(x - n, v, n * 2, 1, snow);
          box(x - n, v, n, 1, white);
        }
      }
    }
  for (let x = 0; x < W2 + 16; x += 13 + rand(11)) {
    if (sea) {
      rock(x, 28 + rand(25), 14 + rand(11));
      kelp(x, 45, 38);
    } else fir(x, 44 + rand(16), 46 + rand(22));
  }
  for (let x = 0; x < W2 + 26; x += 27 + rand(16)) {
    if (sea) {
      coral(x, 50 + rand(15), 25 + rand(18));
      rock(x, 53, 8);
      polyps(x - 10, 59);
    } else fir(x, 58 + rand(15), 46 + rand(22));
  }
  for (let y = 80; y < H2 + 22; y += 17 + rand(14)) {
    for (const x of [rand(14), W2 - rand(12)]) {
      if (sea) {
        rock(x, y, 15);
        kelp(x, y, 36);
        coral(x + 6, y, 25);
      } else fir(x, y, 41 + rand(23));
    }
  }
  for (let i2 = 0; i2 < 170; i2++) {
    const x = 25 + rand(911), y = 70 + rand(450), z = slopes.indexOf(pixels[y * W2 + x]);
    if (z < 7) continue;
    if (sea) {
      kelp(x, y, 14 + rand(11));
      if (i2 % 3 === 0) polyps(x + 6, y + 1);
      else rock(x, y + 1, 6);
    } else {
      rock(x, y, 7);
      if (i2 % 3 === 0) rock(x - 7, y + 2, 5);
      else if (i2 % 2) holly(x + 6, y + 3);
    }
  }
  if (sea)
    for (let i2 = 0; i2 < 88; i2++) {
      const x = rand(W2), y = rand(H2), z = slopes.indexOf(pixels[y * W2 + x]);
      if (z < 2 || z > 7) continue;
      if (i2 % 2) {
        for (let j = 0; j < 5; j++) {
          const a = j * Math.PI * 0.4;
          line(x, y, x + 5 * sin2(a), y - 4 * cos(a), 1, "#d76356");
          line(x, y, x + 5 * sin2(a), y - 4 * cos(a), 0, "#ff9e60");
        }
        dot(x, y, cream);
      } else {
        oval(x, y, 4, 3, "#bf766b");
        for (let j = -2; j <= 2; j++)
          line(x, y + 2, x + j * 2, y - 2, 0, j % 2 ? white : "#ffb8a1");
      }
    }
  for (const { kind, x, y } of props) {
    if (!["cabin", "lodge", "palace", "turret", "temple"].includes(kind))
      continue;
    for (let j = 0; j < 5; j++)
      for (let k = -1; k <= 1; k++) {
        if (j > 1 && rand(5) < 2) continue;
        const u = x + k * 9 - 4 + rand(3), v = y + 12 + j * 5 + rand(2);
        box(u, v, 8, 4, sea ? "#ac9579" : "#a0b8d0");
        box(u, v - 1, 8, 4, sea ? "#d5c5a2" : "#e1e5ee");
        box(u + 1, v - 1, 5, 1, sea ? cream : white);
        dot(u + 5, v + 1, sea ? "#b3a785" : "#b4cadf");
      }
  }
  const draw = {
    palace,
    pearl: clam,
    turret: palace,
    ruin,
    temple,
    reef,
    lodge: cabin,
    snowman,
    cabin,
    copse,
    icefall,
    pillar: (x, y) => {
      column(x, y, 38);
      prism(x, y - 38, 5, 15, glass);
      rock(x - 5, y + 1, 6);
      kelp(x + 7, y + 2, 21);
      polyps(x - 11, y + 5);
    },
    beacon,
    clam,
    lake,
    wreck,
    fan: (x, y) => coral(x, y, 35),
    fir: (x, y) => fir(x, y, 52)
  };
  for (const { kind, x, y, w } of props) draw[kind](x, y, w);
  for (let x = 0; x < W2 + 22; x += 17 + rand(14)) {
    if (sea) {
      kelp(x, 549, 25 + rand(18));
      coral(x + 9, 551, 19 + rand(15));
    } else fir(x, 566 + rand(14), 47 + rand(8));
  }
  return pixels;
}
function runs(pixels) {
  const palette = /* @__PURE__ */ new Map(), previous = new Array(W2);
  for (let y = 0; y < H2; y++) {
    for (let x = 0; x < W2; ) {
      const color = pixels[y * W2 + x];
      let end = x + 1;
      while (end < W2 && pixels[y * W2 + end] === color) end++;
      if (!palette.has(color)) palette.set(color, []);
      const rects = palette.get(color), prior = previous[x];
      if (prior && prior.rects === rects && rects[prior.index + 2] === end && rects[prior.index + 3] === y)
        rects[prior.index + 3]++;
      else {
        previous[x] = { rects, index: rects.length };
        rects.push(x, y, end, y + 1);
      }
      x = end;
    }
  }
  return palette;
}
function prepare(c, layout) {
  const pixels = raster(layout);
  try {
    const host = globalThis.wx || globalThis.tt;
    const layer = typeof OffscreenCanvas === "function" ? new OffscreenCanvas(W2, H2) : host?.createOffscreenCanvas?.({ type: "2d", width: W2, height: H2 });
    if (layer && layer !== c.canvas && typeof c.drawImage === "function") {
      layer.width = W2;
      layer.height = H2;
      const ctx = layer.getContext("2d");
      if (ctx && ctx !== c && ctx.createImageData && ctx.putImageData) {
        const image = ctx.createImageData(W2, H2), palette = /* @__PURE__ */ new Map();
        for (let i2 = 0; i2 < pixels.length; i2++) {
          const key = pixels[i2];
          if (!palette.has(key)) palette.set(key, parseInt(key.slice(1), 16));
          const color = palette.get(key);
          image.data[i2 * 4] = color >>> 16;
          image.data[i2 * 4 + 1] = color >>> 8 & 255;
          image.data[i2 * 4 + 2] = color & 255;
          image.data[i2 * 4 + 3] = 255;
        }
        ctx.putImageData(image, 0, 0);
        return { layer };
      }
    }
  } catch {
  }
  return { palette: runs(pixels) };
}
function atmosphere(draw, time, { sea, phase, props }) {
  const tick = floor(time * 12), t = tick / 12;
  for (let i2 = 0; i2 < (sea ? 182 : 520); i2++) {
    const x = round(
      (i2 * 133.61 + phase * 17 + sin2(t * 0.6 + i2) * 11 + W2 + (sea ? 0 : t * 5)) % W2
    );
    const y = round(
      (i2 * 81.67 + H2 + (sea ? -1 : 1) * t * (5 + i2 % 11) % H2) % H2
    );
    if (sea && i2 % 4 === 0) {
      draw(x - 1, y - 2, 3, 1, snow);
      draw(x - 1, y + 2, 3, 1, aqua);
      draw(x + 2, y - 1, 1, 3, aqua);
      draw(x - 2, y - 1, 1, 3, white);
      draw(x - 1, y - 1, 1, 1, white);
    } else {
      draw(x, y, sea ? 4 + i2 % 5 : 1 + i2 % 2, 1, sea ? "#a1fafa" : white);
      if (i2 % 7 === 0) draw(x + 1, y - 1, 1, 3, white);
    }
  }
  if (!sea) {
    for (const { kind, x, y } of props)
      if (kind === "cabin" || kind === "lodge")
        for (let i2 = 0; i2 < 5; i2++) {
          const j = (i2 * 7 + tick) % 35;
          draw(
            x + 26 + round(j * 0.4 + 2 * sin2(j * 0.25)),
            y - 89 - j,
            4 + floor(j * 0.14),
            3,
            snow
          );
        }
    return;
  }
  for (let i2 = 0; i2 < 6; i2++) {
    const dx = i2 % 2 ? 1 : -1;
    const mid = (i2 * 167 + phase * 91 + t * 12) % 1040;
    for (let j = 0; j < 5; j++) {
      const x = round((dx > 0 ? mid : 1e3 - mid) - j * dx * 12), y = round(105 + i2 * 72 + sin2(0.9 * t + i2) * 8 + sin2(j * 2.5) * 9);
      const color = i2 % 2 ? "#ff8241" : "#ffca4c";
      draw(x - 6 * dx - 1, y - 2, 3, 5, ink3);
      draw(x - 6 * dx, y - 1, 2, 3, color);
      draw(x - 4, y - 2, 9, 5, ink3);
      draw(x - 3, y - 3, 7, 7, ink3);
      draw(x - 3, y - 2, 7, 5, color);
      draw(x - 4, y - 1, 9, 3, color);
      draw(x - 2, y - 2, 2, 5, white);
      draw(x + 2 * dx, y - 1, 1, 2, ink3);
    }
  }
  for (let k = 0; k < 2; k++) {
    const x = round((815 * k + phase * 65 + t * 16) % 1090) - 49, y = round(78 + k * 221 + sin2(t * 0.55) * 13);
    for (let i2 = 0; i2 < 33; i2++)
      draw(x - 9 - i2, y + round(3 * sin2(t + i2 * 0.16)), 2, 1, deep);
    for (let i2 = -19; i2 <= 19; i2++) {
      const r = round(12 * (1 - abs(i2) / 22)), u = x - round(i2 * i2 * (0.038 + 0.012 * sin2(t * 2)));
      draw(u - r, y + i2, 2 * r + 1, 1, ink3);
      draw(u - r + 1, y + i2, 2 * r - 1, 1, deep);
      if (abs(i2) < 18) draw(u - r + 2, y + i2, 2 * r - 4, 1, "#426abe");
      if (i2 % 3 === 0) draw(u + 1, y + i2, 2, 1, ice);
    }
    for (const d of [-1, 1]) {
      draw(x + 6, y + d * 4, 6, 2, ink3);
      draw(x + 6, y + d * 4, 2, 1, white);
    }
  }
}
var cache;
function paintBiome(c, time = 0, camera = {}, theme = "ocean", seed = 0) {
  if (!cache || cache.theme !== theme || cache.seed !== seed) {
    const layout = plan(theme, seed);
    cache = { theme, seed, layout, ...prepare(c, layout) };
  }
  const x = (camera.x || 0) * 0.5, y = (camera.y || 0) * 0.5;
  const l = floor(x), t = floor(y), r = Math.ceil(x + (camera.overview ? W2 : W2 / 2)), b = Math.ceil(y + (camera.overview ? H2 : H2 / 2));
  c.save();
  c.scale(2, 2);
  c.imageSmoothingEnabled = false;
  if (cache.layer) {
    try {
      c.drawImage(cache.layer, l, t, r - l, b - t, l - x, t - y, r - l, b - t);
    } catch {
      cache.layer = null;
      cache.palette = runs(raster(cache.layout));
    }
  }
  if (cache.palette)
    for (const [color, rects] of cache.palette) {
      c.fillStyle = color;
      for (let i2 = 0; i2 < rects.length && rects[i2 + 1] < b; i2 += 4) {
        if (rects[i2] >= r || rects[i2 + 2] <= l || rects[i2 + 3] <= t) continue;
        const start = max(rects[i2], l), top = max(rects[i2 + 1], t);
        c.fillRect(
          start - x,
          top - y,
          min(rects[i2 + 2], r) - start,
          min(rects[i2 + 3], b) - top
        );
      }
    }
  atmosphere(
    (u, v, w, h, c0) => {
      if (u >= r || v >= b || u + w <= l || v + h <= t) return;
      c.fillStyle = c0;
      c.fillRect(u - x, v - y, w, h);
    },
    time,
    cache.layout
  );
  c.restore();
}

// src/ai/regions.js
var biomes = {
  ocean: ["\u73CA\u745A\u738B\u57CE", "\u6F6E\u6C50\u795E\u6BBF", "\u73CD\u73E0\u6D77\u5E8A", "\u6C89\u8239\u9057\u8FF9"],
  ice: ["\u521D\u96EA\u6728\u5C4B", "\u971C\u6708\u5723\u6BBF", "\u767D\u6866\u96EA\u539F", "\u51B0\u6676\u9057\u8FF9"],
  village: ["\u6708\u6CC9\u6751\u843D", "\u6A31\u82B1\u795E\u793E", "\u91D1\u7A57\u9EA6\u7530", "\u6708\u5F71\u9057\u8FF9"]
};
var variant = (g) => g?.theme === "ocean" || g?.theme === "ice";
var regionNames = (g) => biomes[variant(g) ? g.theme : "village"];
function regionWalls(game) {
  return variant(game) ? biomeWalls(game.theme, game.seed ?? 16355) : questWalls;
}
function paintRegion(c, time = 0, camera = {}, game) {
  return variant(game) ? paintBiome(c, time, camera, game.theme, game.seed ?? 16355) : paintQuestWorld(c, time, camera);
}

// src/ai/questSprites.js
var paints = {
  "#": "211827",
  k: "35243b",
  u: "49293a",
  h: "582e2d",
  n: "7f4132",
  o: "a35a36",
  t: "d78441",
  z: "f7b75d",
  s: "c06850",
  p: "f39968",
  f: "ffca86",
  b: "ffe2a2",
  r: "ef7c67",
  D: "16203e",
  B: "263970",
  N: "36589b",
  L: "5b91ce",
  m: "701f38",
  a: "b42335",
  R: "e23837",
  F: "ff6541",
  P: "ff9d6c",
  e: "aa5a27",
  g: "eda332",
  G: "ffe473",
  Y: "fff9bd",
  l: "544879",
  v: "6e8ab4",
  i: "a4c9e2",
  w: "deffff",
  W: "ffffff",
  E: "153e54",
  C: "087888",
  A: "18b2bd",
  T: "3debde",
  X: "a7fff2"
};
var pixelPalette = (extra = {}) => Object.fromEntries(
  Object.entries({ ...paints, ...extra }).map(([k, v]) => [k, "#" + v])
);
function plate(draw, colors2 = pixelPalette()) {
  const grid = Array.from({ length: 64 }, () => []);
  const put = (x, y, key) => {
    grid[y + 16][x + 16] = key;
  };
  const stamp = (x, y, src, flip = false) => {
    for (let j = 0; j < src.length; j++) {
      const row = src[j];
      for (let i2 = 0; i2 < row.length; i2++)
        if (row[i2] !== ".")
          put(x + (flip ? row.length - 1 - i2 : i2), y + j, row[i2]);
    }
  };
  draw(stamp, put);
  const groups = /* @__PURE__ */ new Map();
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; ) {
      const key = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === key) end++;
      if (key) {
        const color = colors2[key];
        if (!groups.has(color)) groups.set(color, []);
        groups.get(color).push(x - 16, y - 16, end - 16);
      }
      x = end;
    }
  }
  return Array.from(groups);
}
function paint(c, x, y, size2, rows, flip = false, tint2) {
  const step = size2 / 32;
  const ox = Math.round(x - size2 / 2), oy = Math.round(y - size2 / 2);
  for (const [color, runs2] of rows) {
    c.fillStyle = tint2?.[color] ?? color;
    for (let i2 = 0; i2 < runs2.length; i2 += 3) {
      const a = Math.round((flip ? 32 - runs2[i2 + 2] : runs2[i2]) * step);
      const b = Math.round((flip ? 32 - runs2[i2] : runs2[i2 + 2]) * step);
      const t = Math.round(runs2[i2 + 1] * step);
      const h = Math.round((runs2[i2 + 1] + 1) * step) - t;
      if (h && b > a) c.fillRect(ox + a, oy + t, b - a, h);
    }
  }
}
function shade2(c, x, y, size2, half = 10) {
  const u = size2 / 32, cx = Math.round(x), cy = Math.round(y + 13 * u), rad = Math.round(half * u);
  c.fillStyle = "rgba(35,29,55,0.24)";
  c.fillRect(
    cx - rad,
    cy - Math.round(u),
    2 * rad,
    Math.max(1, Math.round(2 * u))
  );
  c.fillStyle = "rgba(30,24,49,0.18)";
  c.fillRect(
    cx - Math.round(rad * 0.72),
    cy - Math.round(2 * u),
    2 * Math.round(rad * 0.72),
    Math.max(1, Math.round(4 * u))
  );
}
var face = [
  "..........###.........",
  ".....####hoo####..##..",
  "..###nootonnnno###h#..",
  "...#nooztonnooohnnh#..",
  "..#nnottoonnnhooonh##.",
  ".#hoooonnhonnnhhnnhh#.",
  ".#nnonnhhnnnhhhhnnhh#.",
  "##nnhhohnnhhphhhhnnh#.",
  ".#hnnhhnhhpfp#hhnnhh#.",
  ".#hnhhh#pfbfff#hkhkh#.",
  "..#kkh#fffbffff#hkk#..",
  ".#pshpf##ffff##fphps#.",
  ".#sp#ff#Wfbbf#Wff#ps#.",
  "..#s#ffEAffffEAff#s#..",
  "...#hppfrffffrfpph#...",
  "....##spffssffps##....",
  "......##ssppss##......"
];
var profile = [
  ".........###..........",
  ".....####nto####......",
  "..###nnootoonnnn###...",
  "...#hnotttonoonnooh#..",
  "..#nnottoonnoooononh#.",
  ".#honnonnhhhhnnnooohn#",
  ".#nnonnhhonhnnhhnnhh#.",
  "##hnnhhonnnhhhnhhnnh#.",
  ".#hnnhnhnhhhhphhhnhh#.",
  "..#hnhhhh##hpfp#hhk#..",
  "..#knhh##ps#pfff#h#...",
  ".#nhhkk#ppf#ff##fp#...",
  "..##hkh#pspfbf#Wffp#..",
  "...#kkkh#spfbfEAff#...",
  "....##kkuppffrrffp#...",
  "......###hsppfffps#...",
  ".........##ssss##....."
];
var back = [
  ".........###..........",
  "..##..###hon####......",
  "..#h##nottonnnon###...",
  "..#nnnotoonnoootoo#...",
  ".##nonnotonnnnotonh#..",
  ".#nnoonnnonnnoooonn#..",
  ".#nonnnoonhhoonhnonh#.",
  ".#hnnonnnnhnnnnhhnhh##",
  ".#hnnhhnnohnnhhhnnhh#.",
  "..#hnhhhnhhnnhhhnnh#..",
  "..#hhhhhhhnnhhhhnkh#..",
  ".#sshnhhkhhhhhkhhps#..",
  ".#pphkhhkkhhkhhkkps#..",
  "..#s#khkhkkhkhkk#s#...",
  "...##kkhkkkhkkhk##....",
  ".....##kk#kk#kk#......",
  ".......########......."
];
var chest = [
  "....#maaaaam#....",
  "..##RFPPFFFRR##..",
  ".#Yg#RRFRRRa#Gg#.",
  "#GiNn#aaGgaa#Nie#",
  "#LB#NnonGBNNB#LB#",
  ".#D#NLNooNBGB#D#.",
  ".#D#NNBBooNBB#D#.",
  "..##Bhh#Gg#hh##..",
  "...#DNNNBNNBB#...",
  "..#BgYNBDBBgeD#..",
  "..#BDD#####DDD#.."
];
var sideCoat = [
  "...#amRRRaa#...",
  "..#RFFFRRRRa#..",
  "..#maRRRaRaaG#.",
  ".#gGYgwNNBRae#.",
  ".#iiieBNNnNB#..",
  ".#vBDBBNBnBB#..",
  "..#DBBDNhNB#...",
  "..#Dhuuhheg#...",
  "..#BiBNBNBD#...",
  ".#BgGBNBDge#...",
  ".#DDDD##DDD#..."
];
var cloak = [
  "....#########....",
  "...#RaRFFRRRa#...",
  "..#aRFRRRRaaam#..",
  "..#aRPRRFaRaaa#..",
  "..#RRFRRGGRRmam#.",
  ".#aRFRRGYRRamma#.",
  ".#RFaaRGYRRRama#.",
  ".#RaamRaGgGaaama#",
  "#aRamRaRRRammmaa#",
  "#mmamaRRaaaamamm#",
  "#maaaamamaammma#.",
  ".###mmamaam####..",
  "....###mm##......",
  ".......##........"
];
var shoulderCape = [
  "......#..",
  "....##Ra#",
  "...#RRFa#",
  "...#RFaam",
  "..#RFaama",
  "..#RaamR#",
  ".#aRama##",
  ".#aamRm#.",
  "#aamaam#.",
  "#mama##..",
  ".####...."
];
var leg = [".###.", "#DNB#", "#DBD#", "#ueh#", "#otn#", "#nhh#", "#####"];
var boot = [".###.", "#DBB#", "#geu#", "#nohh#", "#hnoh#", "#####."];
var fist = [
  ".###.",
  "#GBN#",
  "#vLD#",
  "#NDk#",
  "#ghe#",
  "#ufp#",
  "#nnu#",
  ".###."
];
var shortBlade = [
  "..........##",
  ".........#W#",
  "........#Wi#",
  ".......#WWv#",
  "......#Wwi#.",
  "....##Wwi#..",
  "...#GgWi#...",
  "...#YGg#....",
  "...#pgG#....",
  "..#h#e##....",
  ".#eh##......",
  ".#G#........",
  "..#........."
];
var knightCache = /* @__PURE__ */ new Map();
function knightPose(dir, f, strike) {
  const side = dir === "right", away = dir === "up";
  const bob = f === 1 || f === 3 ? -1 : 0;
  const brace = f === 2 ? 1 : 0;
  const sway = [0, -1, 0, 1][f];
  return plate((stamp) => {
    if (side) {
      const wind = strike ? 2 : Math.abs(sway);
      stamp(2 - wind, 15 + bob, [
        ".........###m##",
        ".......##FRRaa#",
        ".......#FRRRaa#",
        "......#RRFaaam#",
        ".....#RFRaama#.",
        "...##RFRaamma#.",
        ".##aRFRamaam#..",
        "#mRRRamaamm#...",
        ".#maamamm##....",
        "..#mmam##......",
        "...####........"
      ]);
      const lift = f === 2 ? -1 : 0;
      stamp(12 + sway * 3, 23 + lift, f === 2 ? boot : leg);
      stamp(15 - sway * 3, 24 + (f === 0 ? -1 : 0), f === 0 ? boot : leg);
      stamp(10 + (strike ? 1 : 0), 15 + bob, sideCoat);
      stamp(14 + sway + (strike ? 3 : 0), 17 + bob, fist);
      stamp(5 + (strike ? 1 : 0), 1 + bob, profile);
      if (!strike) stamp(16 + sway, 14 + bob + brace, shortBlade);
    } else {
      const stride = (away ? -1 : 1) * (strike ? 1 : sway);
      if (!away) {
        stamp(7 + sway + brace, 14 + bob, cloak);
        stamp(4 + sway, 17 + bob, shoulderCape);
        stamp(19 + sway, 17 + bob, shoulderCape, true);
      }
      stamp(
        10 - (strike ? 1 : 0) - brace,
        24 - stride,
        stride > 0 || brace ? boot : leg,
        true
      );
      stamp(
        17 + (strike ? 1 : 0) + brace,
        24 + stride,
        stride < 0 || brace ? boot : leg
      );
      stamp(7, 15 + bob, chest);
      stamp(7 - brace, 17 + bob + stride, fist);
      stamp(20 + brace, 17 + bob - stride, fist, true);
      if (away) stamp(7 + sway + brace, 14 + bob, cloak);
      stamp(5, 1 + bob, away ? back : face);
      if (!strike) {
        if (away) stamp(20, 15 + bob - stride - brace, shortBlade);
        else stamp(0, 15 + bob + stride - brace, shortBlade, true);
      }
    }
  });
}
var arcs = /* @__PURE__ */ new Map();
function arcPose(dir, f) {
  const north = dir === "up", south = dir === "down";
  const aim2 = north ? -Math.PI / 2 : south ? Math.PI / 2 : 0;
  const start = aim2 - 1.21, end = start + f / 11 * 2.42;
  const cx = 16, cy = 19;
  return plate((stamp, put) => {
    const arc = (rad, a, color, dx = 0, dy = 0) => put(
      Math.round(cx + Math.cos(a) * rad - Math.sin(a) * dx),
      Math.round(cy + Math.sin(a) * rad + Math.cos(a) * dx + dy),
      color
    );
    const length = Math.min(1.65, 0.19 + f * 0.25);
    for (let i2 = 0; i2 < 48; i2++) {
      const a = end - length * i2 / 48;
      const r = 24.5 - i2 / 12;
      arc(r, a, "X");
      if (i2 < 39) arc(r - 1, a, "W");
      if (i2 < 28) arc(r - 2, a, "Y");
      if (i2 < 17) arc(r - 3, a, "G");
      if (i2 > 9 && i2 < 35) arc(r - 6, a, "G");
      if (i2 < 12) arc(r + 2, a, "Y");
    }
    for (let r = 5; r <= 25; r += 0.35) {
      const width = r < 11 ? 1 : r < 22 ? 1.7 : 0.7;
      for (let side = -width; side <= width; side += 0.55)
        arc(r, end, "#", side);
    }
    for (let r = 6; r <= 24; r += 0.35) {
      if (r < 10) arc(r, end, "n");
      else {
        arc(r, end, "W");
        if (r < 22) arc(r, end, "i", 1);
        if (r < 20) arc(r, end, "X", -1);
      }
    }
    for (let j = -3; j <= 3; j += 0.35) {
      arc(10, end, "e", j);
      arc(11, end, "G", j);
    }
    arc(11, end, "Y");
    if (!north) {
      const x = Math.round(cx + Math.cos(end) * 7);
      const y = Math.round(cy + Math.sin(end) * 7);
      stamp(x - 2, y - 2, [".###.", "#gbp#", "#hpo#", "#nuu#", ".###."]);
    }
  });
}
function paintKnight(c, x, y, size2, dir = "down", frame = 0, slash = 0, tint2) {
  const flip = dir === "left";
  if (flip) dir = "right";
  else if (dir !== "up" && dir !== "right") dir = "down";
  const f = frame & 3;
  const strike = slash > 0;
  const key = dir + f + (strike ? "attack" : "walk");
  if (!knightCache.has(key)) knightCache.set(key, knightPose(dir, f, strike));
  let arc;
  if (strike) {
    const step = Math.min(11, Math.floor(slash * 12));
    const k = dir + step;
    if (!arcs.has(k)) arcs.set(k, arcPose(dir, step));
    arc = arcs.get(k);
  }
  shade2(c, x, y, size2, 9);
  const behind = dir === "up" || dir === "right" && slash < 0.31;
  if (arc && behind) paint(c, x, y, size2, arc, flip);
  paint(c, x, y, size2, knightCache.get(key), flip, tint2);
  if (arc && !behind) paint(c, x, y, size2, arc, flip);
}
var glitter = ["..X..", "..W..", "XWWWX", "..W..", "..X.."];
var fairyHair = [
  "..........####.......",
  ".......###XWi#.......",
  ".....##iwWiT####.....",
  "...##iwwWWWWwwii#....",
  "..#iwWWXiwwWXXwii#...",
  ".#iWWwiXwWWiiXiwiw#..",
  ".#wwiXwwWiwXwwXiWwi#.",
  "#iiXiwwWiiGiXiwXwwi#.",
  "#XwiwwiigGYGgiXiiwi#.",
  "#iwWwiigXgTgiwXivii#.",
  "#vwwigXipfXfpiXgiwi#.",
  ".#wivipffbbbfppiviw#.",
  ".#vvXf##fffff##fXvv#.",
  ".#vlpf#Wfbbbf#Wfplv#.",
  ".#iivfCAffbffCAfvii#.",
  ".#ivlppfrfffrfppli#..",
  "..#ivvpsfffpfspvi#...",
  "..#iXi##sspss##Xi#...",
  "..#iGvi#######iGv#...",
  ".#iwivl#.....#viiw#..",
  "#iwXiv#.......#vXwi#.",
  "#iXvv#.........#vXi#.",
  ".#vv#...........#v#..",
  "..##.............#..."
];
var fairyDress = [
  "....#CiXTC#....",
  "...#wWiGiwW#...",
  "..#piwgTgwiip#.",
  ".#sf#iXTi#fps#.",
  ".###CiwWXiA##..",
  "...#TiwWXiC#...",
  "..#AiwwWWiTC#..",
  ".#TiwGwiwGiAC#.",
  "#iTGgviiivgGTi#",
  ".#CCvvipiiACC#.",
  "..##E##p###E#..",
  "......##......."
];
var wing = [
  "EX.......",
  "EwiA.....",
  "EwWWTA...",
  ".TWiXXTA.",
  ".TXWiTXTA",
  "..TXWiTTX",
  "...TXXXAv",
  "...ATXAi.",
  ".ATiXTiv.",
  "AXwXXiA..",
  "AwiTA....",
  "iXA......"
];
function fairyPose(tick) {
  const floating = [0, 1, 2, 1, 0, -1, -2, -1][tick];
  const flap = tick % 4, rise = [0, 2, 3, 2][flap], shift = [0, 1, 3, 1][flap];
  return plate((stamp) => {
    stamp(-1 + shift, 12 + floating - rise, wing);
    stamp(24 - shift, 12 + floating - rise, wing, true);
    stamp(8, 16 + floating, fairyDress);
    stamp(5, -1 + floating, fairyHair);
    stamp(21, 4 + floating, [
      "...##..",
      "..#Wi#.",
      "##iXi##",
      "#GgAgW#",
      ".igGwi#",
      "#wWi#i#",
      ".##..#."
    ]);
    if (tick % 4 < 2) stamp(1, 5 + floating, glitter);
    if (tick % 4 > 1) stamp(27, 21 - floating, glitter);
  });
}
var fairies = /* @__PURE__ */ new Map();
function paintFairy(c, x, y, size2, time = 0) {
  const phase = Math.floor(time * 8) & 7;
  if (!fairies.has(phase)) fairies.set(phase, fairyPose(phase));
  shade2(c, x, y, size2, 6);
  paint(c, x, y, size2, fairies.get(phase));
}
var melon = pixelPalette({
  j: "163948",
  q: "185763",
  d: "13816b",
  c: "24b777",
  y: "66df69",
  x: "b3f880",
  O: "f0ffb3",
  g: "fff079"
});
var grape = pixelPalette({
  j: "30204c",
  q: "4b286b",
  d: "773aa1",
  c: "a64ed3",
  y: "d58bfc",
  x: "f2b6ff",
  O: "fff3ff"
});
var jelly = [
  "........########........",
  "......##xxOOxxxy##......",
  "....##xOOxxxxxxxyy##....",
  "...#xOOxxxxyyyyyyyyx#...",
  "..#xOWWWxyyyyyyyyyyxy#..",
  "..#xWWxxyyyyyyyyyyyyc#..",
  ".#yxxxyyyyyyyyyyyyycyc#.",
  ".#yxyy###yyyyyy###yycc#.",
  "#yxxyy#W#yyyyyy#W#yycyc#",
  "#xyyyy###yyyyyy###yycyc#",
  "#yyyycjjjcyyyyycjjjcycc#",
  "#cyyrryyyc#cc#cyyyrrycd#",
  "#cyyycycyyc##cyycyyyccd#",
  "#dcycccccccccccccccccdd#",
  "#dcdddcdcccccccddddddcq#",
  ".#yccdddddddddddcccccq#.",
  "..#dycccccdddcccyycdq#..",
  "...##ddddccccccdddq##...",
  ".....###qqqqqqqq###.....",
  "........########........"
];
var leaf = [
  ".......##..####.",
  ".#####.###gxyyG#",
  "#xyyyx#g#xxxyc#.",
  "#dddyygGgdcdd#..",
  ".###cc#e####....",
  "....###e#.......",
  ".......##......."
];
var crown = [
  "......##......",
  ".....#YG#.....",
  ".##..#Yg#..##.",
  "#YG##YGgg##YG#",
  "#gGGGgGgGGGgg#",
  ".#GgGgRgGggg#.",
  ".#ygGgmgGgge#.",
  "..#eGGGGGge#..",
  "..##########.."
];
var slimes = /* @__PURE__ */ new Map();
function slimePose(phase, elite) {
  const lift = [0, 1, 2, 3, 2, 1, 0, 0][phase];
  const drop = [3, 1, 0, 0, 0, 1, 2, 4][phase];
  const squeeze = drop >= 3;
  return plate(
    (stamp) => {
      const top = 10 - lift + drop;
      let line = top;
      for (let j = 0; j < jelly.length; j++) {
        if ([2, 4, 13, 14].slice(0, drop).includes(j)) continue;
        let row = jelly[j];
        if (squeeze)
          row = row.slice(0, 3) + row[3] + row.slice(3, -3) + row.slice(-4);
        stamp(squeeze ? 3 : 4, line++, [row]);
      }
      stamp(elite ? 9 : 8, top - (elite ? 7 : 5), elite ? crown : leaf);
    },
    elite ? grape : melon
  );
}
function paintSlime(c, x, y, size2, time = 0, elite = false) {
  const phase = Math.floor(time * 9) & 7;
  const key = phase + (elite ? 8 : 0);
  if (!slimes.has(key)) slimes.set(key, slimePose(phase, elite));
  shade2(c, x, y, size2, 11);
  paint(c, x, y, size2, slimes.get(key));
}
var crystal = [
  ".........##.........",
  "........#YW#........",
  ".......#GWWY#.......",
  "......#GWWXXY#......",
  ".....#YWWXTTXG#.....",
  "....#YWXXTTTTTG#....",
  "...#YWXXXTATTTXG#...",
  "..#YWWWXXTAATTTXG#..",
  ".#GWiXXXYTAATTTTXe#.",
  "#YWiiXXXYTAAATTTXXg#",
  "#YXXiiiTWTAATTTiiXg#",
  "#GXXYWWWWWWWWWWXXig#",
  ".#GiiXXTWTTTTTXiiv#.",
  "..#giXTTYTACCCiiv#..",
  "...#viTTXTCCCiiv#...",
  "....#viTXTCCLiv#....",
  ".....#viXTCNiv#.....",
  "......#viTLiv#......",
  ".......#iXiv#.......",
  "........#Yi#........",
  ".........##........."
];
var shards = Array.from(
  { length: 8 },
  (_, step) => plate((stamp) => {
    const rise = [1, 2, 2, 1, 0, -1, -1, 0][step];
    stamp(6, 5 + rise, crystal);
    if (step < 4) stamp(23, 4 + step, glitter);
    if (step >= 4) stamp(1, 13 + step, glitter);
  })
);
function paintShard(c, x, y, size2, time = 0) {
  shade2(c, x, y, size2, 5);
  paint(c, x, y, size2, shards[Math.floor(time * 8) & 7]);
}

// src/ai/questCast.js
var colors = pixelPalette({
  q: "36254d",
  d: "65449b",
  j: "9261d9",
  J: "c28dff",
  H: "f6cfff",
  V: "255379",
  U: "277eb6",
  M: "62ceff",
  I: "c8f6ff",
  x: "295033",
  y: "679e37",
  Z: "bcea58"
});
var defaults = {
  archer: "#288559",
  mage: "#8644CF",
  diver: "#237CAB",
  knight: "#CA3731"
};
var tints = /* @__PURE__ */ new Map();
function cloth(hex) {
  if (!tints.has(hex)) {
    if (tints.size >= 32) tints.clear();
    const mix = (other, t) => "#" + [1, 3, 5].map((i2) => {
      const n = parseInt(hex.slice(i2, i2 + 2), 16);
      return Math.round(n + (parseInt(other.slice(i2, i2 + 2), 16) - n) * t).toString(16).padStart(2, "0");
    }).join("");
    tints.set(hex, {
      [colors.m]: mix("#160e32", 0.68),
      [colors.a]: mix("#170f34", 0.35),
      [colors.R]: hex,
      [colors.F]: mix("#fffbd0", 0.36),
      [colors.P]: mix("#fffff0", 0.69)
    });
  }
  return tints.get(hex);
}
function fabric(hero, role) {
  return /^#[0-9a-f]{6}$/i.test(hero?.color) ? hero.color : defaults[role];
}
var march = [0, -1, 0, 1];
var hover = [0, -1, -2, -1, 0, 1, 2, 1];
var rightAngle = { down: Math.PI / 2, up: -Math.PI / 2, right: 0 };
var { cos: cos2, sin: sin3, round: round2, abs: abs2 } = Math;
var hand = [".###.", "#Gge#", "#ufp#", "#ons#", ".###."];
var glove = [".###.", "#WiL#", "#vNB#", "#DDL#", ".###."];
var sparkle = [".X.", "XWX", ".X."];
var air = [".iX.", "iW.T", "i..A", ".TA."];
function axes(put, x, y, a) {
  const dx = cos2(a), dy = sin3(a);
  const pixel = (u, v, c) => put(round2(x + u * dx - v * dy), round2(y + u * dy + v * dx), c);
  const line = (u, v, end, w, c) => {
    const n = Math.ceil(Math.max(abs2(u - end), abs2(v - w)) * 2) || 1;
    for (let i2 = 0; i2 <= n; i2++)
      pixel(u + (end - u) * i2 / n, v + (w - v) * i2 / n, c);
  };
  return { pixel, line };
}
function shaft(pen, u, v, fork) {
  const { line, pixel } = pen;
  for (const j of [-1, 1]) line(u, v + j, u + 14, v + j, "#");
  line(u, v, u + 16, v, fork ? "i" : "g");
  line(u + 2, v - 1, u + 11, v - 1, fork ? "v" : "e");
  for (const sign of [-1, 1]) {
    if (fork) {
      line(u + 10, v, u + 12, v + 3 * sign, "#");
      line(u + 12, v + 3 * sign, u + 16, v + 3 * sign, "#");
      line(u + 12, v + 2 * sign, u + 15, v + 2 * sign, "T");
      pixel(u + 16, v + 2 * sign, "W");
    } else {
      line(u - 1, v + 2 * sign, u + 3, v + 2 * sign, "#");
      line(u, v + sign, u + 3, v + sign, "T");
      pixel(u + 4, v + sign, "G");
    }
    line(u + 12, v + 2 * sign, u + 18, v, "#");
    line(u + 12, v + sign, u + 15, v + sign, sign > 0 ? "L" : "i");
  }
  line(u + 11, v, u + 17, v, "W");
  pixel(u + 12, v, "G");
}
var orb = [
  "....XXX....",
  "..XTwwwTX..",
  ".XTWwwwwAX.",
  ".TwWXTwXwT.",
  "XwwiTWXwvwX",
  "XwTwWWWwTwX",
  "XwviTWTvvwX",
  ".TwviwivwT.",
  ".AXwwiwwXA.",
  "..LAwwwAL..",
  "....LLL...."
];
var bolts = /* @__PURE__ */ new Map();
function paintMissile(c, x, y, angle, hero, time = 0) {
  const mage = hero?.icon === "mage", fork = hero?.icon === "diver";
  const turn = round2(angle * 32 / (2 * Math.PI)) & 31;
  const key = (mage ? "orb" : fork ? "fork" : "arrow") + turn;
  if (!bolts.has(key))
    bolts.set(
      key,
      plate((stamp, put) => {
        const pen = axes(put, 16, 16, turn * Math.PI / 16);
        if (mage) {
          for (let i2 = -3; i2 <= 3; i2++) {
            pen.line(-10 + abs2(i2) * 2, i2, -1, i2, abs2(i2) > 1 ? "j" : "J");
            pen.pixel(-13 + abs2(i2) * 2, i2, "H");
          }
          stamp(11, 11, orb);
        } else shaft(pen, -9, 0, fork);
      }, colors)
    );
  paint(c, x, y, 48, bolts.get(key));
  if (mage || fork) {
    const t = time * 12 % 4;
    c.fillStyle = mage ? "#ffcbff" : "#b8ffff";
    for (const s of [-1, 1]) {
      const r = 10 + t * 2;
      c.fillRect(
        round2(x - cos2(angle) * r - s * sin3(angle) * 4),
        round2(y - sin3(angle) * r + s * cos2(angle) * 4),
        2,
        2
      );
    }
  }
}
function paintAdventurer(c, x, y, size2, hero, dir = "down", frame = 0, attack = 0) {
  const role = hero?.icon;
  if (!["mage", "archer", "diver"].includes(role)) {
    const hex = fabric(hero, "knight");
    return paintKnight(
      c,
      x,
      y,
      size2,
      dir,
      frame,
      attack,
      hex.toUpperCase() === defaults.knight ? void 0 : cloth(hex)
    );
  }
  const flip = dir === "left";
  const facing2 = flip ? "right" : dir === "up" || dir === "right" ? dir : "down";
  const tick = attack > 0 ? attack < 0.34 ? 1 + Math.floor(attack * 5 / 0.34) : Math.min(11, 6 + Math.floor((attack - 0.34) * 9)) : 0;
  const f = frame & 3, key = role + facing2 + f + ":" + tick;
  if (!heroes.has(key)) heroes.set(key, outfit(role, facing2, f, tick));
  shade2(c, x, y, size2, 9);
  paint(c, x, y, size2, heroes.get(key), flip, cloth(fabric(hero, role)));
}
function paintRelic(c, x, y, size2, item, time = 0) {
  const name = item?.icon;
  if (name !== "snowflake" && !Object.prototype.hasOwnProperty.call(treasures, name))
    return paintShard(c, x, y, size2, time);
  if (!relics2.has(name)) {
    const art = treasures[name];
    relics2.set(
      name,
      plate(
        name === "snowflake" ? frost : (stamp) => stamp(
          16 - Math.floor(art[0].length / 2),
          16 - Math.floor(art.length / 2),
          art
        ),
        colors
      )
    );
  }
  shade2(c, x, y, size2, 6);
  const tick = Math.floor(time * 8) & 7, u = size2 / 32;
  paint(c, x, y + hover[tick] * u, size2, relics2.get(name));
  paint(
    c,
    x + (tick < 4 ? 9 : -11) * u,
    y + (tick < 4 ? -9 : 4) * u,
    size2,
    sparkles[tick % 4 === 1 ? 0 : 1]
  );
}
function paintFoe(c, x, y, size2, item, time = 0, elite = false) {
  const icon = item?.icon;
  if (!["shark", "crab", "bat", "dragon", "ghost"].includes(icon))
    return paintSlime(c, x, y, size2, time, elite);
  const k = Math.floor(time * 9) & 7, key = icon + (k + (elite ? 8 : 0));
  if (!beastFrames.has(key)) beastFrames.set(key, beast(icon, k, elite));
  shade2(c, x, y, size2, 10);
  paint(c, x, y, size2, beastFrames.get(key));
}
var hood = [
  ".........######.........",
  "......###PFFRRR###......",
  "....##FPFFFRRRRRaa##....",
  "...#RFFFRFRRRRRRaaaR#...",
  "..#RFFFRRRaRRRaRRaaaR#..",
  ".#RFPRRRRRRgGRRRRaaaaa#.",
  ".#RFRRRaaagYGgaaaaaaaR#.",
  "#aRRRaaageGXGGegeaaaaam#",
  "#aRaaegGYGgmgGYGGgeaaam#",
  "#aRgeGgmm#####mmmgGgeam#",
  "#aegGm##.......##mmGgem#",
  "#aGm##...........##mmGm#",
  ".#em#..............#me#.",
  ".#am#..............#ma#.",
  "..#m#..............#m#..",
  "..#am#............#ma#..",
  "...###............###..."
];
var rearHood = [
  ".........######.........",
  "......###PFFRRR###......",
  "....##FPFFFRRRRRaa##....",
  "...#RFFFRFRRRRRRaaaR#...",
  "..#RFFFRRRaRRRaRRaaaR#..",
  ".#RFPRRRRmaRaamRRaaaaa#.",
  ".#RFRRRRmaRRaRamRaaaaR#.",
  "#aRRRRamaRRRFRRamRaaaam#",
  "#aRRRamaRRFgGRRRamaaaam#",
  "#aRRamaRFFgYeRRRamamaam#",
  "#aRaaamaRRgGRRRaamaamam#",
  "#aRRaaamaRRRRRaamRaaamm#",
  ".#aRRRaamaRRRaamRRaaam#.",
  ".#maRaaaamaRaamRaaaamm#.",
  "..#maaRaaamRamaRaaamm#..",
  "..##mmaaaamaamaammam##..",
  "....##mmmmmmmmmmmm##....",
  "......############......"
];
var sideHood = rearHood.map(
  (r, k) => k > 6 ? r.slice(0, Math.max(11, 24 - k)) + (k < 10 ? "eg#" : "#") : r
);
var feather = [
  "....###",
  "..##YW#",
  ".#YYYG#",
  "#YFFG#.",
  "#GgG#..",
  "#gg#...",
  "#e#....",
  "##....."
];
var leather = [
  "...##aFRRRam##...",
  "..#YgmaaaGgaaG#..",
  ".#gBGgGmGbgmnNg#.",
  "#vDL#RRogGghRDve#",
  "#LDh#RRRnoRaR#BD#",
  ".#D#RFaanhaam#D#.",
  "..#amannoRaaRm#..",
  "..#hhnn#Gg#hhu#..",
  "..#RFaaRmeRRam#..",
  ".#aegGRamaRGgea#.",
  ".#mmmaam#maamm#..",
  "..######.#####..."
];
var arrows = [
  ".##...##..",
  "#wT#.#wT#.",
  "#TA#.#TA#.",
  ".#Ag##Ag#.",
  "..#g##g#..",
  ".#eGggGe#.",
  ".#nnoonh#.",
  ".#nznnoh#.",
  "..#otnh#..",
  "..#nnhh#..",
  "..#nhhh#..",
  "...####..."
];
var pointed = [
  "..........######..............",
  "........##PPFFRR##............",
  ".......#FRRRaaRRRR##..........",
  "......#Raaam##RFRRRR#.........",
  ".....#amm##.#FRRRRaRR#........",
  "....#am##..#aRRgRRRRa#........",
  "....###...#aRRYggRRaam#.......",
  ".........#aRRRgRRRRaaa#.......",
  "........#mRRFRRRRRaaaaa#......",
  ".......#mhhegggGggehhuu#......",
  ".....##agGGYGYXXXGYGGggga##...",
  "..###RaaammmGgTATgGmmmmmaa###.",
  "##FFRFRRRRaaamgGgmaaaRRRaamma#",
  "#aRRRRaaammmmmmmmmmmmaaaaaamm#",
  ".##mmmmm##############mmmmm##.",
  "...#####..............#####..."
];
var hair = [
  ".###.",
  "#wiL#",
  "#iwv#",
  "#wiv#",
  "#iiv#",
  "#ivL#",
  "#ivl#",
  "#vl#.",
  "##..."
];
var robe = [
  ".....##mamm##.....",
  "...##RFRRRaam##...",
  "..#GgmamaammmgG#..",
  ".#FRgGgYGgGgeaam#.",
  ".#am#RgiTgRa#amm#.",
  ".#a#FR#gG#aam#ma#.",
  "..#hheeGGeheeh#...",
  "..#PRRRmgRRRaa#...",
  ".#FFRRamgmRRaaa#..",
  ".#RRRaagYgaaamm#..",
  "#aRaagGgmGGeaamm#.",
  "#megGYmm#mmGYggem#",
  ".#mmm###.###mmmm#.",
  "..###.......####.."
];
var globe = [
  "...####...",
  "..#GwwG#..",
  ".#gWXTTg#.",
  "#g#XTwTA#g#",
  "#G#TTXTN#G#",
  "#g#CAANB#g#",
  ".#G#LLN#G#.",
  "..#g##g#..",
  "...#YG#...",
  "...#ge#...",
  "....##...."
];
var helmet = [
  "........########........",
  ".....###GYGGggge###.....",
  "....#GYYGGGggggggge#....",
  "...#GYGggeeeggeeeegg#...",
  "..#GYggeh########hegg#..",
  ".#GYge##VVMwMMMMVV##eg#.",
  ".#Gge#VIIwMwMMMUMMUV#e#.",
  "#gGe#VIwIMwMMMMMUMMUVe#.",
  "#YGg#VwIMwMMMUUUMMUMV#g#",
  "#Gge#VIMwMMUUUUUUMUMV#g#",
  "#ggg#VMwMMUUUUVVVUUMV#e#",
  "#gee#VUUMM##UUUV##UVB#e#",
  "#GGg#VUUUM#WUUUV#WUVB#g#",
  ".#ge#BUUUV##UVVB##VBB##.",
  ".#Ygg#BBBVVVD##DVVBB#g#.",
  "..#Ggg##BBB#GgGe#B##ge#.",
  "...#eGgg###g#vv#g#gge#..",
  "....##eGggg#gGeg#gee#...",
  "......###eeeh##hee##....",
  ".........########......."
];
var helmSide = [
  "........########........",
  ".....###GYGGggge###.....",
  "....#GYYGGGggggggge#....",
  "...#GYGggeeeggeeeegg#...",
  "..#GYggeh########hegg#..",
  ".#GYge##RRFaa#iIMMM#eg#.",
  ".#Gge#RFFRRa#iIwwMMU#g#.",
  "#gGe#RFRRRaa#IwMIMMUU#g#",
  "#YGg#FRRRRa#IwMIMMMUUVg#",
  "#Gge#RRRaaR#IwMMMMUUUVg#",
  "#ggg#Raaaam#IMMMUUUVVVg#",
  "#gee#Raaamm#MMUUUV##UUg#",
  "#GGg#eaaamm#UUUUUV#WUVg#",
  ".#ge#emmmmmm#UUUVV##VB##",
  ".#Ygg#e#mmmm#VVVBBBBB##.",
  "..#Ggg##eeeeg#####gggg#.",
  "...#eGgg#####gggg#GevVG#",
  "....##eGgggeeeegg#GevLG#",
  "......###eeehhhhe##ege#.",
  ".........########..###.."
];
var helmBack = [
  "........########........",
  ".....###GYGGggge###.....",
  "....#GYYGGGggggggge#....",
  "...#GYGggeeeggeeeegg#...",
  "..#GYggeh########hegg#..",
  ".#GYge##FPRRFRRaaa##eg#.",
  ".#Gge#FFRFRRRRaaaaam#e#.",
  "#gGe#PFRFRRRRRaaaaammg#.",
  "#YGg#PFRRRaaaagGaaaa#gg#",
  "#Gge#FRRRaaagGGYGaam#gG#",
  "#ggg#RRRaaagGeeeeaam#gg#",
  "#gee#RRRaaaaaaaaaamm#ee#",
  "#GGg#aaaammmmmmmmmmm#ge#",
  ".#ge#mmmmm######mmmm#g#.",
  ".#Ygg####ggGYYGgg###gg#.",
  "..#Ggggggeegvvgeeeggge#.",
  "...#eGggggg#vv#ggggge#..",
  "....##eeeeeh##heeeee#...",
  "......##############...."
];
var suit = [
  "...##########...",
  ".##YggggGgggee#.",
  "#FR#eeLvvvLee#R#",
  "#PD#RFR#GG#aa#D#",
  "#RD#RRB#vv#Ba#D#",
  ".##aRBB#vv#Baa#.",
  "..#aaBB#LL#Bam#.",
  "..#Lggg#Gg#ggv#.",
  "..#BRRBBBBRRaD#.",
  "..#DaaDDDDaaDD#.",
  "...###########.."
];
var tank = [
  "..####..",
  ".#Gggg#.",
  ".#ivvi#.",
  "#wiiLLv#",
  "#wiLLLv#",
  "#wiLLLv#",
  "#ggggee#",
  "#wiLLLv#",
  "#wiLLLv#",
  "#wiLLLv#",
  "#ggggee#",
  "#ivvvvl#",
  ".######."
];
var fin = [
  ".###..",
  "#aRB#.",
  "#RDB#.",
  "#uGg#.",
  "#RRaa#",
  "#FPFR#",
  "#Raam#",
  "#####."
];
var lens = [".####..", "#YGGg#.", "#GiUv#.", "#gwLB#.", "#evBD#.", ".####.."];
var heroes = /* @__PURE__ */ new Map();
function outfit(role, dir, f, tick) {
  const diver = role === "diver", mage = role === "mage";
  const away = dir === "up", side = dir === "right";
  const ready = tick > 0, draw = tick > 0 && tick < 6;
  const swing = march[f], bounce = f & 1 ? -1 : 0, brace = f === 2 ? 1 : 0;
  const height = bounce + (ready && draw ? 1 : 0);
  const reach2 = ready ? draw ? round2(tick * 0.65) : Math.max(0, 9 - tick) : 0;
  return plate((stamp, put) => {
    const weapon = () => {
      if (mage) {
        const tipX = side ? 25 + reach2 * 2 : 4 - reach2, tipY = (away && ready ? 8 : 12) + height - reach2 * 2;
        const gripX = side ? 21 + reach2 : 7 - reach2, gripY = 22 + height - reach2;
        const { line } = axes(put, 0, 0, 0);
        for (const j of [-1, 1, 0])
          line(gripX + j, gripY + 6, tipX + j, tipY + 2, j === 0 ? "t" : "#");
        stamp(tipX - 5, tipY - 6, globe);
        if (ready) {
          for (let k = 0; k < 5; k++) {
            const a = k * Math.PI * 0.4 + tick * 0.45, r = draw ? 11 - tick : tick + 2;
            stamp(
              tipX + round2(cos2(a) * r) - 1,
              tipY + round2(sin3(a) * r) - 1,
              k % 2 ? sparkle : ["Y"]
            );
          }
          if (tick >= 4 && tick <= 7) stamp(tipX - 5, tipY - 6, orb);
        }
        stamp(gripX - 2, gripY - 2, hand);
        return;
      }
      if (!ready) {
        const x2 = side ? 21 + swing : away ? 24 : 7;
        const y = 22 + height + brace;
        const pen2 = axes(put, x2, y, side ? -0.58 : away ? -0.92 : -2.2);
        if (diver) shaft(pen2, -4, 0, true);
        else bow(pen2, 0, 0);
        stamp(x2 - 2, y - 2, diver ? glove : hand);
        return;
      }
      const aim2 = rightAngle[dir], u = side ? 26 : away ? 22 : 16, v = side ? 20 + height : away ? 0 : 25 + height;
      const pen = axes(put, u, v, aim2);
      const grip = (a, b) => stamp(
        u + round2(a * cos2(aim2) - b * sin3(aim2)) - 2,
        v + round2(a * sin3(aim2) + b * cos2(aim2)) - 2,
        diver ? glove : hand
      );
      if (diver) {
        const thrust = draw ? -reach2 : Math.max(0, 11 - tick);
        for (const j of [-2, -1, 0, 1, 2])
          pen.line(
            -10 + thrust,
            j,
            1 + thrust,
            j,
            abs2(j) === 2 ? "#" : j === -1 ? "i" : "B"
          );
        pen.line(-5 + thrust, 1, -1 + thrust, 1, "g");
        if (draw) shaft(pen, -8 + thrust, 0, true);
        else
          stamp(
            u + round2(cos2(aim2) * (tick + 1)) - 1,
            v + round2(sin3(aim2) * (tick + 1)) - 2,
            air
          );
        grip(thrust - 7, 2);
        grip(thrust, 2);
      } else {
        const taut = draw ? 1 + tick : tick === 6 ? -2 : 0;
        bow(pen, 0, taut);
        if (draw) shaft(pen, -taut - 2, 0, false);
        if (tick === 6)
          stamp(
            u + round2(cos2(aim2) * 9) - 2,
            v + round2(sin3(aim2) * 9) - 2,
            glitter
          );
        grip(-taut - 2, 2);
        grip(4, -2);
      }
    };
    if (away && ready) weapon();
    if (side && !diver) {
      stamp(1 + swing, 15 + height, [
        ".......#####",
        "......#RFRa#",
        ".....#RFRaa#",
        "...##FRRaa#.",
        ".##RFRRaam#.",
        "#aRRRRaamm#.",
        "#aaaamamm#..",
        ".##mmm###...",
        "...###......"
      ]);
    }
    const stride = (away ? -1 : 1) * (ready ? 1 : swing), spread = brace + (ready ? 1 : 0);
    const foot = (x2, y, lift, flip) => stamp(x2, y, diver ? fin : lift ? boot : leg, flip);
    foot(
      side ? 12 + 3 * stride : 10 - spread,
      23 - (side ? brace : stride),
      brace || stride > 0,
      true
    );
    foot(
      side ? 15 - 3 * stride : 17 + spread,
      24 + (side ? f === 0 ? -1 : 0 : stride),
      stride < 0 || f === 0,
      false
    );
    const x = side ? 10 : 8;
    stamp(
      x - (mage ? 1 : 0),
      15 + height,
      diver ? suit : mage ? robe : leather
    );
    stamp(
      side ? 14 + swing : 7,
      19 + height + (side ? 0 : stride),
      diver ? glove : hand
    );
    if (!side) stamp(20, 19 + height - stride, diver ? glove : hand);
    if (diver) {
      stamp(4, -1 + height, away ? helmBack : side ? helmSide : helmet);
      if (side) stamp(8, 8 + height, lens);
      if (side || away) stamp(side ? 6 : 12, 14 + height, tank);
      if (!side && !away) stamp(4, 9 + height, lens);
      stamp(1 + swing, 3 + height, air);
      stamp(4 - swing, -1 + height, sparkle);
    } else {
      stamp(side ? 6 : 5, 1 + height, away ? back : side ? profile : face);
      if (mage) {
        if (!side) stamp(22, 10 + height, hair, true);
        stamp(side ? 10 : 5, 10 + height, hair);
        if (away) stamp(12, 11 + height, hair);
        stamp(side ? 1 : 0, -4 + height, pointed);
        stamp(5, 1 + height, sparkle);
      } else {
        stamp(4, height, side ? sideHood : away ? rearHood : hood);
        stamp(side ? 6 : 22, 1 + height, feather, side);
        if (away || side) stamp(side ? 4 : 12, 14 + height, arrows);
      }
    }
    if (!away || !ready) weapon();
  }, colors);
}
function bow({ line, pixel }, u, force) {
  for (const s of [-1, 1]) {
    line(u - force - 1, 0, u - 1, 11 * s, "w");
    for (const j of [-1, 1, 0]) {
      const c = j === 0 ? "g" : "#";
      line(u - 1 + j, 11 * s, u + 3 + j, 7 * s, c);
      line(u + 3 + j, 7 * s, u + 5 + j, 3 * s, c);
      line(u + 5 + j, 3 * s, u + 5 + j, 0, c);
    }
    pixel(u - 1, 11 * s, "Y");
    pixel(u + 5, 3 * s, "Y");
    pixel(u + 4, 2 * s, "e");
  }
}
var crest = [
  ".....##.....",
  ".##.#YG#.##.",
  "#YG##Gg##YG#",
  "#gGGggggGGg#",
  ".#GgGRRgGg#.",
  ".#ggGaaGge#.",
  "..########.."
];
var maw = [
  "............####.........",
  "...........#UUi#.........",
  "..........#UMML#.........",
  ".........#UMULv#.........",
  "........#MUVVVV#.........",
  ".....###MMUUUUUV###......",
  "...##iIIMMMMMMUUUUU##....",
  "..#IIwMMMMMMMMMUUUUUV##..",
  ".#IIwMMMMMMMMMMUUUUUVVV#.",
  ".#MMMMMM##MMMUUUUUEUUVV#.",
  "#iMMMMM#W#MMUUUUUEUUEUVV#",
  "#MMMUMM###MUUUUUUEUUEUVV#",
  "#IIwwwMMEBMMiIIIIUEUUUVV#",
  "#wWIwwwIIIwwwwwwIIIIiiUV#",
  ".#W#aWW##W##W##WwwwIIiv#.",
  "..#iaWaaaRaaRaaWwwIIii#..",
  "...#iiWaWiWiWwwwwiivi#...",
  "....##iiwwwIIIiiiiv##....",
  "......###ivvvvvv###......",
  ".........#######........."
];
var caudal = [
  ".......##",
  "......#i#",
  "..####MM#",
  "##MMMUUV#",
  "#MUUUVV#.",
  "#UVVVV#..",
  "#VVBEV#..",
  "##VVVVV#.",
  "..###VUV#",
  ".....##V#",
  ".......##"
];
var flipper = [
  ".UUMM#.",
  ".VUMM#.",
  "#BUUM#.",
  "#BVvM#.",
  ".#BVU#.",
  "..#BV#.",
  "...##.."
];
var ghost = [
  ".......########......",
  ".....##HHwwwwHH##....",
  "...##HwwWWWWwwwwH#...",
  "..#HwwWWWWwwwwwwHH#..",
  ".#HwwWWwwwwwwwHHHwH#.",
  ".#wwWwwwwwwwwwwHHHJ#.",
  "#HwwwwwwwwwwwwwHHHHJ#",
  "#Hwwwq##wwwww##qHHHJ#",
  "#wwwq#W#wwwww#W#qHHJ#",
  "#Hwwq###wwwww###qHJj#",
  "#HwwwqqwwwwwwwqqHHJj#",
  "#JHwrppwwqqqwwwppHJj#",
  "#JHwwwwwwqRqwwwwHHJj#",
  "#JHHwwwwwwwwwwwHHJjj#",
  "#jJHHwwwwwwwwwHHJJjd#",
  "#jJJHwwwwwwwwHHJJjjd#"
];
var wisp = ["..###..", ".#HwH#.", "#HwwHJ#", "#JHHJj#", ".###j#.", "....#.."];
var batFace = [
  "..##............##..",
  ".#dJ#..........#Jd#.",
  ".#JpJ#........#JpJ#.",
  "#dJspj########jpsJd#",
  "#dJpjJjJHHJJJjjjpJd#",
  "#qjjJHHJJjjjjjjjjdq#",
  ".#dJJJjjjjjjjjjjdd#.",
  ".#jJj##jjjjjj##jjd#.",
  ".#jd#GW#dddd#WG#jd#.",
  ".#dd#gR#dddd#Rg#dd#.",
  "..#dd##dddddd##dd#..",
  "..#djrrq####qrrjd#..",
  "...#ddd#WaaW#ddq#...",
  "....#dqd####dqq#....",
  ".....##qqqqqq##.....",
  ".......######......."
];
var batWing = [
  "...####.......",
  "..#jJJd##.....",
  ".#jJdqjdj##...",
  ".#jdqqqjddj#..",
  "#jdqqdqdjddj#.",
  "#dqqdqdddjdd#.",
  "#qqdqddqdjddq#",
  "#qdqqdqqqjjdq#",
  "#dq#qqqq#jjjq#",
  "#q#.##q#.#jjq#",
  "##....#...#jq#",
  "#..........#q#"
];
var crabFace = [
  "..####........####..",
  ".#GGzg#......#GGzg#.",
  ".#z#Wg#......#z#Wg#.",
  ".#F##F########F##F#.",
  "..#RRFPzPPPPPPFRR#..",
  ".#RFPzPFFFFFFFFFRR#.",
  "#RFPFFFFFRRRFFFFFRR#",
  "#FFFRRFFF##FFFRRFRa#",
  "#RRapppR#RR#RpppaRa#",
  "#aRRRRRRRaaRRRRRRam#",
  ".#aRRFFRRRRRRRFRaa#.",
  "..#maaRRRFRRRRaam#..",
  "...##aammmmmmaa##...",
  ".....##########....."
];
var claw = [
  "...####..",
  "..#PzF#..",
  ".#PzF#...",
  "#FPF#..##",
  "#FFR#.#F#",
  "#FRRa#FR#",
  "#RFRRRRa#",
  ".#RRRRa#.",
  "..#aaa#..",
  "...#m#...",
  "....##..."
];
var drake = [
  "...##.............##...",
  "..#YG#...........#GY#..",
  "..#GgG#...###...#GgG#..",
  ".#GggG####gGg####GggG#.",
  ".#gee#TTXXYGYXTTT#eeg#.",
  ".#ge#TXXXTTgTTTTTA#eg#.",
  "..##AXXTTAAgAATAAAA##..",
  ".#ATAATTTAAAAAATAATTA#.",
  "#TACT###TAAAAAT###ACAT#",
  "#CACA#GW#TAATG#WG#ACAC#",
  ".#AC##ga#AAAAA#ag##CA#.",
  ".#CAT###TXXXXXT###TAC#.",
  "..#CAATTX#TTT#XTTACC#..",
  "...#CATTAAAAAAATTCC#...",
  "....#CATW#EEE#WTAC#....",
  "....#ECAAWWGWWAAC#.....",
  "....#EAAC#####CAA#.....",
  "...#CAC##GYYYG##CA#....",
  "...#CA##GgggggG##C#....",
  "...#ECC#gYYYYYg#CE#....",
  "....###eggGGGge###.....",
  "......#egggggge#.......",
  ".......########........"
];
var drakeWing = [
  "...###.......",
  "..#TXA##.....",
  ".#TXAACA#....",
  ".#XAggeAA##..",
  "#TAgggAeeAA#.",
  "#AggGeAeeee#.",
  "#AgggAeheeeA#",
  "#CggeAeheeAA#",
  "#CeheAeh##Ae#",
  "#E###Eh#..#A#",
  "##...##....##"
];
var beastFrames = /* @__PURE__ */ new Map();
function beast(icon, k, elite) {
  return plate((stamp, put) => {
    const up = hover[k], s = march[k & 3], b = abs2(up);
    const pair = (x, y, art) => {
      stamp(x, y, art);
      stamp(32 - x - art[0].length, y, art, true);
    };
    let top = 0;
    if (icon === "shark") {
      top = 6 + up;
      stamp(23 - b, top + 7 + s, caudal);
      stamp(1, top, maw);
      stamp(15 + s, top + 13, flipper);
      if (k < 5) stamp(-3, top + 8 - k, air);
    } else if (icon === "ghost") {
      top = 6 + up;
      stamp(6, top, ghost);
      for (let x = 0; x < 21; x++) {
        const tail = 2 + round2(1.6 * sin3(x * 0.87 + k * 0.8));
        for (let y = 0; y <= tail; y++)
          put(
            x + 6,
            top + 16 + y,
            y === tail || x === 0 || x === 20 ? "#" : y === tail - 1 ? "d" : abs2(x - 10) < 6 ? "J" : "j"
          );
      }
      pair(2, top + 10 + s, wisp);
    } else if (icon === "crab") {
      top = 11 + round2(up * 0.5);
      for (let i2 = 0; i2 < 3; i2++) {
        const rise = march[i2 + k & 3];
        pair(1 + i2 * 3, top + 8 + i2 * 2 + rise, [
          "..####.",
          ".#RRaa#",
          "#F###..",
          "##....."
        ]);
      }
      pair(0, top - 4 + up, claw);
      stamp(6, top, crabFace);
    } else {
      const flying = icon === "bat";
      top = (flying ? 10 : 5) + round2(up * 0.5);
      const wing2 = flying ? batWing : drakeWing;
      const flap = up * 2 + 1;
      for (let i2 = 0; i2 < wing2[0].length; i2++) {
        const off = round2(flap * (1 - i2 / wing2[0].length));
        for (let j = 0; j < wing2.length; j++) {
          const p = wing2[j][i2];
          if (p && p !== ".") {
            put(i2 - 1, top + j + off + (flying ? 1 : 6), p);
            put(32 - i2, top + j + off + (flying ? 1 : 6), p);
          }
        }
      }
      if (flying) {
        pair(11, top + 13, ["###", "#gd#", "#q#", ".#."]);
        stamp(6, top, batFace);
      } else {
        pair(6, top + 18 + s, [
          ".####.",
          "#ATAC#",
          "#ACC#.",
          "#YGY#.",
          "####.."
        ]);
        stamp(5, top, drake);
      }
    }
    if (elite)
      stamp(
        10,
        Math.max(0, top + (icon === "shark" ? -2 : icon === "crab" ? -6 : -3)),
        crest
      );
  }, colors);
}
var treasures = {
  pearl: [
    "......#######......",
    "....##XWWWWWX##....",
    "...#XWWWWWWWWwX#...",
    "..#XWWwIIIIIIWWX#..",
    ".#XWWIwwwwwwwIwwX#.",
    ".#WWIwWWWwwwwwIiX#.",
    "#XWIwWWWWwwwwwwIiw#",
    "#WWIwwWWwwwwwwwIiw#",
    "#WWIwwwwwwwwwwwIiw#",
    "#WWiwwwwwwwwwwIiiH#",
    "#XwiIwwwwwwwIIIiJH#",
    "#HwiIIwwwwIIIiiJHH#",
    "#JHwiIIIIIIiiiJHHJ#",
    ".#JHwiiiiiiiJJHHJ#.",
    ".#jJHwJJJJJHHWJJj#.",
    "..#djJHHHHHHHHJd#..",
    "...#ljJJJHHJJjl#...",
    "....##ldjjjdl##....",
    "......#######......"
  ],
  shell: [
    "......###..###......",
    "...###wYg##Ywb###...",
    "..#Yw#YbgYYgbY#wY#..",
    "..#YbbgbgbbgbgbbY#..",
    ".##Ybf#bgffgb#fbY##.",
    "#Yw#YfPbgffgbPfY#wY#",
    "#YbYf#PbgPPgbP#fYbY#",
    "#bf#bfPgbPPbgPfb#fb#",
    "#PfbPYf#bffb#fYPbfP#",
    ".#Pfb#Pf#bb#fP#bfP#.",
    ".#RPfbPfbffbfPbfPR#.",
    "..#FRPfbPbbPbfPRF#..",
    "...#aRPfPffPfPRa#...",
    "....#aRPfbbfPRa#....",
    ".....##RFPPFR##.....",
    "......#egggge#......",
    ".....#YYgfPgYY#.....",
    ".....#gfppppfg#.....",
    "......########......"
  ],
  gem: [
    ".....##########.....",
    "....#WXwiiwwXwi#....",
    "...#WXTiXWWWWiTX#...",
    "..#WTATXwwwiiwXAT#..",
    ".#XTAAXwwiiiiiwXAT#.",
    "#YWWWWWWWWWWWWWWWWY#",
    "#wXXTAYMMMXXMMYATXw#",
    ".#wXTTYiMMXXMiYTTi#.",
    "..#iXTAwiMMMiwaTL#..",
    "...#iXAAwiMiwaTL#...",
    "....#LXAwiMiwTL#....",
    ".....#LTAwiwTL#.....",
    "......#LTAwTL#......",
    ".......#LwXL#.......",
    "........#iw#........",
    ".........##........."
  ],
  coin: [
    "......######......",
    "....##YYGGgg##....",
    "...#YWWGGGGGge#...",
    "..#YWGeeGGeeGge#..",
    ".#YWGeGGGGGGeGge#.",
    ".#YGeGGGYYGGGeGe#.",
    "#YwGeGGYYYYGgeGge#",
    "#YGegggYYGGggeGge#",
    "#YGeggGYYGgggeGge#",
    "#GGeggGYYGgggeGge#",
    "#GGeggGYYGgggeGge#",
    "#gGegYYYYYGggeGge#",
    ".#gGegggggggeGge#.",
    ".#gGGeeeeeeeGGge#.",
    "..#gGGGGGGGGgge#..",
    "...#egggggggge#...",
    "....##eeeeee##....",
    "......######......"
  ],
  star: [
    ".........##.........",
    "........#YG#........",
    "........#WG#........",
    ".......#YWGg#.......",
    ".......#WGGg#.......",
    "......#YWGGgg#......",
    ".#####YWWGGGgg#####.",
    "#YWWWWWWYGGGGGGGGgg#",
    "#YGGGGGYGGGGGGGggge#",
    ".#YGGGYGGGGGGgggge#.",
    "..#YGGGGGGGGgggge#..",
    "...#YGGGGGGgggge#...",
    "....#YGGGGgggge#....",
    "....#YGGGggggge#....",
    "...#YGGgggggggge#...",
    "...#YGgggeegggge#...",
    "...#Ggge####egge#...",
    "..#Gge##....##ege#..",
    "..###.........###..."
  ],
  apple: [
    ".........##..#####.",
    "........#o###ZZZy#.",
    "........#tn#ZZyy#..",
    ".........#hxyyy#...",
    "....####.#h####....",
    "..##PFFF##n#FFF##..",
    ".#PbbPFFFRRFFFRRR#.",
    ".#bYWbPFFFRFFRRRa#.",
    "#FbWWPFFFRRRRRRRRa#",
    "#FPPFFFFFRRRRRRRRa#",
    "#FFFFFFFRRRRRRRRaa#",
    "#FFFFRRRRRRRRRRaaa#",
    ".#FRRRRRRRRRRRaaa#.",
    ".#RRRRRRRRRRaama#..",
    "..#RRRRRRRRaamm#...",
    "...#aaaRRaaaam#....",
    "....#mmaaaamm#.....",
    ".....###..###......"
  ],
  flower: [
    ".......#####.......",
    "......#WwHHJ#......",
    "......#wHHHJ#......",
    "..#####HHHJJ#####..",
    ".#WWwHHJHHJHHHJJJ#.",
    ".#wHHHJ#ggg#HHJJj#.",
    ".#HHJJ#gYYGg#JJjj#.",
    "..#JJJ#gGGGg#Jjj#..",
    "...##HH#ggg#HJ##...",
    "..#WWwHJHHJHHHJj#..",
    "..#wHHJHJJJHHJJj#..",
    "..#HJJJj#y#JJJjj#..",
    "...####.#y#.####...",
    ".####...#y#....###.",
    ".#ZZy##.#y#..##Zy#.",
    "..#Zyyy##y###Zyy#..",
    "...##yxxyyxyyyy#...",
    ".....###yyxx###....",
    "........###........"
  ],
  key: [
    "............#####...",
    "..........##YWWGG##.",
    ".........#YGgggeGgg#",
    ".........#Wge###eGg#",
    ".........#Yg#...#gg#",
    ".........#Gg#...#gg#",
    ".........#Yge###egG#",
    "........#YgggggggGe#",
    ".......#YGgeegggge#.",
    "......#YGge##eee##..",
    ".....#YGge#..###....",
    "....#YGge#..........",
    "...#YGgeG#..........",
    "..#YGge#G#..........",
    ".#YGge#.#...........",
    "#YGgeG#.............",
    "#Gge#G#.............",
    ".#e#.#..............",
    "..#................."
  ],
  heart: [
    "...#####....#####...",
    "..#PbbPF#..#PFFFR#..",
    ".#PYWPPFF##PFFFRRa#.",
    "#PYWWPFFFFPFFFRRRaR#",
    "#PbPPFFFFFFFRRRRRRa#",
    "#PFFFFFFFRRRRRRRRRa#",
    "#FFFFFRRRRRRRRRRaaa#",
    ".#FFRRRRRRRRRRRaam#.",
    "..#FRRRRRRRRRRaam#..",
    "...#RRRRRRRRRaam#...",
    "....#RRRRRRRaam#....",
    ".....#RRRRRaam#.....",
    "......#RRRaam#......",
    ".......#Raam#.......",
    "........#am#........",
    ".........##........."
  ]
};
function frost(stamp, put) {
  for (let arm = 0; arm < 6; arm++) {
    const { line } = axes(put, 16, 16, Math.PI * arm / 3 - Math.PI / 2);
    for (const s of [-1, 1]) {
      line(1, s, 10, s, "V");
      line(5, 0, 8, 4 * s, "V");
    }
    line(2, 0, 10, 0, "W");
    for (const s of [-1, 1]) line(5, 0, 8, 3 * s, "X");
  }
  stamp(13, 13, ["..ww..", ".wIMw.", "wIwMMw", "wMwwUw", ".wMMw.", "..ww.."]);
}
var relics2 = /* @__PURE__ */ new Map();
var sparkles = [glitter, sparkle].map(
  (art) => plate(
    (stamp) => stamp(
      16 - Math.floor(art.length / 2),
      16 - Math.floor(art.length / 2),
      art
    )
  )
);

// src/ai/questHud.js
var ink4 = "#15182c";
var deep2 = "#20223a";
var cream2 = "#fff3cb";
var honey = "#ffda78";
var teal = "#97f9e4";
var glyphs = {
  heart: [
    "..rr..rr..",
    ".rwwrrrrr.",
    "rwwrrrrrrr",
    "rwrrrrrrrr",
    "rrrrrrrrrr",
    ".rrrrrrrd.",
    "..rrrrdd..",
    "...rrdd...",
    "....dd...."
  ],
  q: [
    "...yyy...",
    "...ddd...",
    "..wwwww..",
    "...w.w...",
    "..w...w..",
    ".w.....w.",
    "wrrrrrrrw",
    "rwwrrrrrd",
    "rwrrrrrdd",
    ".rrrrrdd.",
    "..ddddd.."
  ],
  k: [
    "......ww....ww",
    ".....wgw...wgw",
    "....wgg...wgg.",
    "...wgg...wgg..",
    "..wgg...wgg...",
    ".wgg...wgg....",
    "..wgg...wgg...",
    "...wgg...wgg..",
    "....wgg...wgg.",
    ".....ggg...ggg"
  ],
  j: [
    ".........www",
    "........wwgw",
    ".......wwggw",
    "......wwggg.",
    ".....wwggg..",
    "....wwggg...",
    "y..wwggg....",
    "yywwggg.....",
    ".yyggg......",
    "..yyy.......",
    ".y..yy......",
    "y....y......"
  ],
  archer: [
    ".......wwwww",
    "..y...wwgggw",
    "...y....wgww",
    "...yy..ww.gw",
    "....yyww...w",
    "....wwy.....",
    "...ww.yy....",
    "..ww..yy....",
    ".ww...y.....",
    "ww...y......",
    "....y......."
  ],
  mage: [
    "........gg..",
    "......ggwwg.",
    ".....ggwwwgg",
    ".....gggwgg.",
    ".....ygggg..",
    "....yyy.....",
    ".....y......",
    "....y.......",
    "...y........",
    "..y.........",
    ".y..........",
    "y..........."
  ],
  diver: [
    ".....w.w..ww",
    "......wwwgw.",
    "......gwgw..",
    "....w.ggw..w",
    ".....wgw.ww.",
    ".....wwww...",
    "....yy......",
    "...yy.......",
    "..yy........",
    ".yy.........",
    "yy.........."
  ]
};
function glyph(c, name, x, y, size2) {
  const rows = glyphs[name], palette = {
    r: "#ff5567",
    d: "#ac344f",
    w: "#fff7dc",
    y: honey,
    g: "#62d9e8"
  };
  const left = Math.round(x - rows[0].length * size2 / 2), top = Math.round(y - rows.length * size2 / 2);
  for (let i2 = 0; i2 < rows.length; i2++)
    for (let j = 0; j < rows[i2].length; j++) {
      const col = palette[rows[i2][j]];
      if (!col) continue;
      c.fillStyle = col;
      c.fillRect(left + j * size2, top + i2 * size2, size2, size2);
    }
}
function paintCompass(c, box, text, scene, game, areaNames, area) {
  const { hero, stage, time: t, targets, camera } = scene;
  const item = game.objects.find((o) => o.effect === "score");
  const foe = scene.enemies.find((o) => o.boss);
  const panel = (x, y, w, h, edge = "#d9ad68", fill = deep2) => {
    box(x - 2, y - 2, w + 4, h + 7, ink4, 8);
    box(x, y, w, h, edge, 7);
    box(x + 2, y + 2, w - 4, h - 4, fill, 6);
  };
  const target = targets[0];
  if (stage === "gate" || stage === "return") {
    const x = target.x - camera.x, y = target.y - camera.y;
    if (stage === "gate") {
      for (let k = 0; k < 5; k++) {
        c.beginPath();
        c.arc(x, y - 24, 35 + k * 3, 0, Math.PI * 2);
        c.lineWidth = 3;
        c.strokeStyle = ["#5dfaf4", "#3b8aef", "#333366", honey, ink4][k];
        c.stroke();
      }
      for (let i2 = 0; i2 < 8; i2++) {
        const a = i2 * Math.PI / 4 + t;
        box(
          x + 41 * Math.cos(a) - 4,
          y - 28 + 41 * Math.sin(a),
          8,
          8,
          cream2,
          2
        );
      }
    }
    panel(x - 52, y - 105 + Math.sin(4 * t) * 4, 104, 29);
    text(
      stage === "gate" ? "\u5F00\u542F\u661F\u95E8" : "\u4EA4\u4ED8\u59D4\u6258",
      x,
      y - 90 + Math.sin(4 * t) * 4,
      17,
      cream2
    );
  }
  if (scene.pulse) {
    const p = scene.pulse, x = p.x - camera.x, y = p.y - camera.y;
    c.beginPath();
    c.arc(x, y, 82, 0, Math.PI * 2);
    c.fillStyle = "rgba(255,48,43,.29)";
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = "#ff524b";
    c.stroke();
    c.beginPath();
    c.arc(x, y, p.time / 1.25 * 82, 0, Math.PI * 2);
    c.strokeStyle = cream2;
    c.stroke();
    text("\u95EA\u907F\uFF01", x, y - 65, 19);
  }
  panel(20, 17, 264, 62);
  box(24, 21, 55, 54, "#41425d", 5);
  paintAdventurer(c, 52, 49, 58, game.hero);
  const lives = Math.min(6, game.hits);
  for (let i2 = 0; i2 < lives; i2++) {
    c.save();
    if (i2 >= scene.life) c.globalAlpha = 0.22;
    glyph(c, "heart", 98 + 23 * i2, 36, 2);
    c.restore();
  }
  text(
    game.hits > 6 ? "\xD7" + scene.life : "Lv." + hero.level,
    250,
    36,
    16,
    cream2,
    53
  );
  paintRelic(c, 98, 61, 26, item, t);
  text(
    (item?.name || "\u6708\u6676") + " " + scene.score + " / " + game.goal,
    190,
    61,
    19,
    teal,
    152
  );
  panel(350, 18, 176, 43);
  text(areaNames[area], 438, 40, 21, cream2, 152);
  panel(547, 18, 124, 43);
  text("\u5730\u56FE  M", 609, 40, 20, cream2);
  panel(818, 18, 66, 43);
  box(840, 29, 7, 21, cream2, 1);
  box(854, 29, 7, 21, cream2, 1);
  if (foe) {
    panel(346, 76, 328, 47, "#c47a6e");
    text(
      "\u9057\u8FF9\u9886\u4E3B \xB7 " + (game.objects.find((o) => o.effect === "harm")?.name || "\u5B88\u536B"),
      510,
      92,
      17,
      cream2
    );
    box(357, 106, 306, 9, ink4, 1);
    box(357, 106, 306 * foe.hp / foe.max, 9, "#ff7669", 1);
  }
  if (stage === "intro") {
    const x = scene.fairy.x - camera.x, y = scene.fairy.y - camera.y;
    panel(x - 58, y - 91 + Math.sin(4 * t) * 4, 116, 32);
    text("\u5F15\u8DEF\u7CBE\u7075", x, y - 75 + Math.sin(4 * t) * 4, 18, honey);
    panel(66, 397, 828, 118);
    box(83, 413, 82, 86, "#343958", 6);
    paintFairy(c, 124, 456, 78, t);
    const lines = game.peaceful ? [
      "\u8FF7\u5931\u7684\u5FAE\u5149",
      {
        ice: "\u7B2C\u4E00\u573A\u96EA\u634E\u6765\u4E00\u5C01\u6CA1\u6709\u5B57\u7684\u4FE1\u3002",
        ocean: "\u6D77\u6D41\u5377\u8D70\u4E86\u738B\u57CE\u7684\u73CD\u85CF\u3002",
        village: "\u98CE\u5439\u6563\u4E86\u5C0F\u9547\u7684\u613F\u671B\u3002"
      }[game.theme] || "\u6563\u843D\u7684" + item.name + "\u5728\u7B49\u4F60\u3002",
      "\u627E\u56DE " + game.goal + " " + counter(item) + item.name + "\uFF0C\u56DE\u6765\u627E\u6211\u5427\u3002"
    ] : [
      "\u661F\u95E8\u7684\u7EA6\u5B9A",
      areaNames[0] + "\u7684\u706F\u5FEB\u7184\u706D\u4E86\u3002",
      "\u627E\u56DE " + game.goal + " " + counter(item) + item.name + "\uFF0C\u7A7F\u8FC7\u661F\u95E8\uFF0C\u51FB\u8D25\u9057\u8FF9\u9886\u4E3B\u3002"
    ];
    c.save();
    c.textAlign = "left";
    c.textBaseline = "middle";
    for (let i2 = 0; i2 < lines.length; i2++) {
      c.font = (i2 ? "500 20" : "bold 22") + "px sans-serif";
      c.fillStyle = i2 ? cream2 : honey;
      c.fillText(lines[i2], 185, 426 + i2 * 31, 479);
    }
    c.restore();
    box(685, 426, 188, 59, "#b97842", 8);
    box(685, 422, 188, 58, honey, 7);
    c.fillStyle = ink4;
    c.font = "bold 22px sans-serif";
    c.textAlign = "center";
    c.fillText("\u63A5\u53D7\u59D4\u6258  E", 779, 452);
    return;
  }
  const tx = hero.x - camera.x, ty = hero.y - camera.y;
  c.save();
  if (ty > 416 && tx < 370) c.globalAlpha = 0.44;
  panel(20, 434, 330, 84);
  const zone = target ? (target.x >= 960 ? 1 : 0) + (target.y >= 540 ? 2 : 0) : area;
  text(
    (game.story ? "\u59D4\u6258" : "\u63A2\u7D22") + " \xB7 " + areaNames[zone],
    121,
    458,
    19,
    honey,
    184
  );
  text("\u524D\u5F80  E", 296, 458, 18, teal, 79);
  c.fillStyle = "#605165";
  c.fillRect(34, 474, 300, 2);
  text(scene.task, 184, 495, 20, cream2, 301);
  c.restore();
  const actions = game.peaceful ? [["k", 0, "\u95EA\u907F"]] : [
    ["q", scene.potionCooldown, "\u836F\u6C34 \xD7" + scene.potions],
    ["k", scene.dashCooldown, "\u95EA\u907F"],
    [
      "j",
      0,
      { archer: "\u5C04\u7BAD", mage: "\u65BD\u6CD5", diver: "\u9C7C\u53C9" }[game.hero.icon] || "\u6325\u5251"
    ]
  ];
  actions.forEach(([key, wait, label], i2) => {
    const x = 896 - (actions.length - i2 - 1) * 87;
    c.save();
    if (ty > 418 && Math.abs(tx - x) < 52) c.globalAlpha = 0.43;
    panel(x - 35, 444, 70, 74, key === "j" ? honey : "#998981");
    glyph(
      c,
      key === "j" && glyphs[game.hero.icon] ? game.hero.icon : key,
      x,
      469,
      3
    );
    text(
      wait > 0 ? wait.toFixed(1) + "s" : label,
      x,
      502,
      16,
      wait ? teal : cream2,
      63
    );
    box(x - 42, 437, 24, 24, honey, 4);
    c.fillStyle = ink4;
    c.font = "bold 16px sans-serif";
    c.textAlign = "center";
    c.fillText(key.toUpperCase(), x - 30, 450);
    c.restore();
  });
}

// src/ai/atlas.js
var areaOf = (p) => (p.x >= 960 ? 1 : 0) + (p.y >= 540 ? 2 : 0);
var size = 11 / 30;
var ink5 = "#181831";
var gold2 = "#FFE087";
var ivory = "#fff6dc";
var marks = (scene) => scene.targets?.slice() || [
  ...scene.drops,
  ...scene.enemies.filter((e) => e.treasure)
];
var pin = ({ x, y }) => ({
  x: Math.round(128 + x * size),
  y: Math.round(72 + y * size)
});
var pads = [
  [480, 320],
  [1440, 330],
  [480, 816],
  [1440, 826]
];
var captions = [
  [285, 110],
  [664, 110],
  [285, 304],
  [664, 304]
];
var distance2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function diamond(c, x, y, s, color) {
  c.fillStyle = color;
  for (let j = -s; j <= s; j += 2) {
    const r = s - Math.abs(j);
    c.fillRect(x - r - 1, y + j, 2 * r + 2, 2);
  }
}
function crystal2(c, x, y) {
  diamond(c, x, y, 18, ink5);
  diamond(c, x, y, 14, gold2);
  diamond(c, x, y, 10, "#e97536");
  diamond(c, x, y - 3, 6, ivory);
}
function mapTarget(p, scene) {
  if (p.x < 128 || p.x > 832 || p.y < 72 || p.y > 468) return null;
  const goals = marks(scene);
  const closest = goals.sort(
    (a, b) => distance2(p, pin(a)) - distance2(p, pin(b))
  )[0];
  if (closest && distance2(p, pin(closest)) < 36) return closest;
  const caption = captions.findIndex(
    ([x, y]) => Math.abs(p.x - x) < 74 && Math.abs(p.y - y) < 24
  );
  if (caption >= 0) {
    const [x, y] = pads[caption];
    return goals.find((o) => areaOf(o) === caption) || { x, y };
  }
  return { x: (p.x - 128) / size, y: (p.y - 72) / size };
}
function drawQuestHud(c, box, text, scene, expanded, game) {
  const { hero, camera } = scene;
  const area = areaOf(hero);
  const areaNames = regionNames(game);
  const title = game.title;
  if (!expanded) paintCompass(c, box, text, scene, game, areaNames, area);
  const goals = marks(scene);
  if (!expanded) {
    const target = goals.sort(
      (a, b) => distance2(a, hero) - distance2(b, hero)
    )[0];
    if (!target) return;
    const dx = target.x - camera.x, dy = target.y - camera.y;
    if (dx > 18 && dx < 942 && dy > 78 && dy < 519) return;
    const max2 = Math.max(Math.abs(dx - 480) / 434, Math.abs(dy - 295) / 188);
    const x2 = Math.round(480 + (dx - 480) / max2), y2 = Math.round(295 + (dy - 295) / max2);
    c.save();
    c.translate(x2, y2);
    c.rotate(Math.atan2(dy - 295, dx - 480));
    c.fillStyle = ink5;
    c.beginPath();
    c.moveTo(12, -13);
    c.lineTo(33, 0);
    c.lineTo(12, 13);
    c.closePath();
    c.fill();
    c.fillStyle = gold2;
    c.beginPath();
    c.moveTo(15, -7);
    c.lineTo(26, 0);
    c.lineTo(15, 7);
    c.closePath();
    c.fill();
    c.restore();
    crystal2(c, x2, y2);
    return;
  }
  box(0, 0, 960, 540, "rgba(10,13,32,.86)", 0);
  text(title + " \xB7 \u63A2\u7D22\u5730\u56FE", 480, 37, 30, ivory, 645);
  box(770, 16, 94, 41, "#47425f", 7);
  text("\u6536\u8D77", 817, 37, 22, ivory, 85);
  box(122, 66, 716, 408, "#d4ac73", 4);
  box(125, 69, 710, 402, ink5, 3);
  c.save();
  c.translate(128, 72);
  c.scale(size, size);
  paintRegion(c, 0, { x: 0, y: 0, overview: true }, game);
  c.restore();
  for (let i2 = 0; i2 < 4; i2++) {
    const [x2, y2] = captions[i2];
    box(x2 - 64, y2 - 18, 128, 36, "rgba(22,19,44,.9)", 5);
    text(areaNames[i2], x2, y2, 20, i2 === area ? gold2 : ivory, 122);
  }
  for (const o of goals) {
    const p = pin(o);
    crystal2(c, p.x, p.y);
  }
  const { x, y } = pin(hero);
  for (const [r, color] of [
    [12, ink5],
    [9, "#ffffff"],
    [6, "#1e99ed"]
  ]) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  text(
    "\u84DD\u70B9\u662F\u4F60   \xB7   \u70B9\u91D1\u8272\u6807\u8BB0\u524D\u5F80   \xB7   \u70B9\u5730\u9762\u524D\u5F80   \xB7   M \u6536\u8D77",
    480,
    506,
    21,
    ivory,
    873
  );
}

// src/ai/quest.js
var limits = [56, 112, 1864, 1026];
var clamp2 = (v, min2, max2) => Math.max(min2, Math.min(max2, v));
var distance3 = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
var layouts = /* @__PURE__ */ new WeakMap();
function terrain2(game) {
  const cached = layouts.get(game);
  if (cached && cached.theme === game.theme && cached.seed === game.seed)
    return cached;
  const obstacles = regionWalls(game);
  const walls = obstacles.map(([l, t, r, b]) => [l - 8, t - 26, r + 8, b - 18]);
  function open(x, y) {
    return x >= limits[0] && x <= limits[2] && y >= limits[1] && y <= limits[3] && !walls.some(([l, t, r, b]) => x >= l && x <= r && y >= t && y <= b);
  }
  function clear(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    for (const [l, t, r, bot] of walls) {
      if (a.x < l && b.x < l || a.y < t && b.y < t || a.x > r && b.x > r || a.y > bot && b.y > bot)
        continue;
      if (!dx || !dy) return false;
      const enter = Math.max(
        0,
        ((dx > 0 ? l : r) - a.x) / dx,
        ((dy > 0 ? t : bot) - a.y) / dy
      );
      const leave = Math.min(
        1,
        ((dx > 0 ? r : l) - a.x) / dx,
        ((dy > 0 ? bot : t) - a.y) / dy
      );
      if (enter <= leave) return false;
    }
    return true;
  }
  const corners = walls.flatMap(([l, t, r, b]) => [
    { x: l - 2, y: t - 2 },
    { x: r + 2, y: t - 2 },
    { x: l - 2, y: b + 2 },
    { x: r + 2, y: b + 2 }
  ]).filter((p) => open(p.x, p.y));
  const edges = [];
  function ground(x, y) {
    const bound2 = (x2, y2) => ({
      x: clamp2(x2, limits[0], limits[2]),
      y: clamp2(y2, limits[1], limits[3])
    });
    const p = bound2(x, y);
    if (open(p.x, p.y)) return p;
    const candidates = walls.filter(([l, t, r, b]) => p.x >= l && p.x <= r && p.y >= t && p.y <= b).flatMap(([l, t, r, b]) => [
      bound2(l - 2, p.y),
      bound2(r + 2, p.y),
      bound2(p.x, t - 2),
      bound2(p.x, b + 2)
    ]);
    return candidates.concat(corners).filter((q) => open(q.x, q.y)).sort((a, b) => distance3(a, p) - distance3(b, p))[0];
  }
  function waypoint(from, to) {
    if (clear(from, to)) return to;
    const costs = corners.map(
      (q) => clear(q, to) ? distance3(q, to) : Infinity
    );
    const seen = /* @__PURE__ */ new Set();
    let best = Infinity, turn = null;
    while (true) {
      let i2 = -1, low = best;
      for (let j = 0; j < costs.length; j++)
        if (!seen.has(j) && costs[j] < low) {
          i2 = j;
          low = costs[j];
        }
      if (i2 < 0) return turn;
      seen.add(i2);
      const p = corners[i2], total = low + distance3(from, p);
      if (total < best && clear(from, p)) {
        best = total;
        turn = p;
      }
      if (!edges[i2])
        edges[i2] = corners.map(
          (q) => clear(p, q) ? distance3(p, q) : Infinity
        );
      for (let j = 0; j < costs.length; j++)
        costs[j] = Math.min(costs[j], low + edges[i2][j]);
    }
  }
  function slide(actor, dx, dy) {
    if (open(actor.x + dx, actor.y)) actor.x += dx;
    if (open(actor.x, actor.y + dy)) actor.y += dy;
  }
  function walk(actor, target, amount) {
    const d = distance3(actor, target);
    if (d < 1e-3) return;
    const k = Math.min(amount / d, 1);
    const next = {
      x: actor.x + (target.x - actor.x) * k,
      y: actor.y + (target.y - actor.y) * k
    };
    if (open(next.x, next.y) && clear(actor, next)) Object.assign(actor, next);
    else slide(actor, next.x - actor.x, next.y - actor.y);
  }
  const layout = {
    theme: game.theme,
    seed: game.seed,
    clear,
    ground,
    waypoint,
    slide,
    walk
  };
  layouts.set(game, layout);
  return layout;
}
function facing(dx, dy) {
  return Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up";
}
var axis = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
var buttons = {
  arrowup: "up",
  w: "up",
  arrowdown: "down",
  s: "down",
  arrowleft: "left",
  a: "left",
  arrowright: "right",
  d: "right",
  " ": "attack",
  j: "attack",
  enter: "attack",
  k: "dash",
  q: "drink"
};
var vaults = [
  [1520, 320],
  [370, 815],
  [1450, 810]
];
var patrols = [
  [220, 300],
  [645, 320],
  [871, 360]
];
var pace = 243;
var weapons = {
  archer: {
    kind: "arrow",
    range: 340,
    speed: 620,
    cooldown: 0.36,
    push: 7,
    color: "#ffe08b"
  },
  mage: {
    kind: "orb",
    range: 275,
    speed: 365,
    cooldown: 0.61,
    push: 14,
    color: "#e0a7ff"
  },
  diver: {
    kind: "harpoon",
    range: 235,
    speed: 492,
    cooldown: 0.49,
    push: -24,
    color: "#82ffed"
  }
};
var reach = 68;
function createQuest(game, state, rand, sound = () => {
}) {
  const { clear, ground, waypoint, slide, walk } = terrain2(game);
  if (!rand) {
    let seed = game.seed || 16355;
    rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  }
  const role = game.hero || { icon: "knight", name: "\u5251\u58EB" };
  const weapon = Object.prototype.hasOwnProperty.call(weapons, role.icon) ? weapons[role.icon] : null;
  const hero = {
    ...ground(480, 360),
    dir: "down",
    frame: 0,
    level: 1,
    immune: 0
  };
  const fairy = ground(390, 244);
  const relic = game.objects?.find((o) => o.effect === "score");
  const harm = game.objects?.find((o) => o.effect === "harm");
  const peaceful = game.peaceful === true || Boolean(relic && !harm);
  const item = relic || { name: "\u6708\u6676", icon: "crystal", color: "#70dafb" };
  const foe = harm || { name: "\u53F2\u83B1\u59C6", icon: "slime", color: "#89c757" };
  const name = item.name || "\u6708\u6676", enemy = foe.name || "\u53F2\u83B1\u59C6";
  const strength = clamp2(foe.value || 1, 1, 15);
  const unit2 = counter(item);
  const projectiles = [];
  let potions = 2, potionCooldown = 0, dashCooldown = 0, dash = null;
  const camera = { x: 0, y: 0 }, focus = { x: 0, y: 0 };
  let turn = null;
  function follow(dt, snap = false) {
    const rate = snap ? 1 : 1 - Math.exp(-10 * dt);
    focus.x += (clamp2(hero.x - 480, 0, 960) - focus.x) * rate;
    focus.y += (clamp2((hero.y - 360) * 1.1, 0, 540) - focus.y) * rate;
    camera.x = 2 * Math.round(focus.x / 2);
    camera.y = 2 * Math.round(focus.y / 2);
  }
  const keys = /* @__PURE__ */ new Set(), foes2 = [], drops = [], fx = [];
  const goal = game.goal || 3, speed = game.speed || 2;
  let spawned = 0, kills = 0, pressOrigin = null, touch = false, mark = null, queued = false, walked = 0;
  let swing = null, reload = 0, healDelay = 0, near = false;
  let speech = (peaceful ? "\u63A2\u7D22\u5404\u5730\uFF0C\u6536\u96C6 " : enemy + "\u85CF\u7740 ") + goal + " " + unit2 + name, ttl = 4;
  function spawn([x, y], zone) {
    const home = ground(x, y);
    const treasure = zone >= 0;
    const hp = treasure ? 4 : 2;
    foes2.push({
      ...home,
      home,
      hp,
      max: hp,
      id: ++spawned,
      zone,
      treasure,
      elite: treasure,
      stun: 0,
      wind: 0,
      cool: 0,
      offset: rand() * 6.28
    });
  }
  function startWave() {
    const sites = peaceful && goal >= 4 ? [...vaults, [608, 350]] : vaults;
    const count2 = Math.min(sites.length, goal - state.score);
    for (let i2 = 0; i2 < count2; i2++) {
      const zone = (i2 + Math.floor(state.score / sites.length)) % sites.length;
      const [x, y] = sites[zone];
      if (peaceful) {
        let point = ground(x, y);
        if (state.score) {
          const angle = rand() * Math.PI * 2;
          for (let j = 0; j < 8; j++) {
            const a = angle + j * Math.PI / 4;
            const q = ground(x + 120 * Math.cos(a), y + 90 * Math.sin(a));
            if (distance3(hero, q) > 105 && (clear(hero, q) || waypoint(hero, q))) {
              point = q;
              break;
            }
          }
        }
        drops.push({ ...point, age: 1, zone });
      } else spawn(sites[zone], zone);
    }
  }
  if (!peaceful) for (const pad of patrols) spawn(pad, -1);
  startWave();
  function float(o, label, color) {
    fx.push({ x: o.x, y: o.y - 26, life: 0.62, max: 0.62, label, color });
  }
  function burst(p, color) {
    for (let j = 0; j < 9; j++) {
      const angle = rand() * Math.PI * 2, rate = 38 + rand() * 76;
      fx.push({
        x: p.x,
        y: p.y,
        dx: Math.cos(angle) * rate,
        dy: Math.sin(angle) * rate - 30,
        size: 2 + Math.floor(rand() * 4),
        life: 0.33,
        max: 0.33,
        color: j % 3 === 0 ? "#fff8c2" : color
      });
    }
  }
  function greet() {
    ttl = 3.8;
    if (near && state.damage > 0 && healDelay <= 0) {
      state.damage--;
      healDelay = 11;
      float(hero, "+1", "#92ffab");
      sound("prize");
      speech = "\u6CC9\u6C34\u4E3A\u4F60\u6062\u590D\u4E86 1 \u70B9\u751F\u547D";
    } else if (state.score >= goal) {
      if (foes2.some((s) => s.boss)) speech = "\u5B88\u62A4\u8005\u51FA\u73B0\u4E86\uFF0C\u6309 M \u67E5\u770B\u4F4D\u7F6E";
      else if (drops.some((s) => s.boss))
        speech = "\u8BB0\u5F97\u5E26\u56DE\u5B88\u62A4\u8005\u7559\u4E0B\u7684" + name;
      else speech = name + "\u6536\u96C6\u5B8C\u6210\uFF0C\u6B22\u8FCE\u56DE\u6765\uFF01";
    } else
      speech = "\u8FD8\u5DEE " + (goal - state.score) + " " + unit2 + name + (peaceful ? "\uFF0C\u6309 M \u770B\u4F4D\u7F6E" : "\uFF0C\u627E\u5E26\u6807\u8BB0\u7684\u602A\u7269");
  }
  function restore(amount) {
    const restored = Math.min(amount, state.damage);
    state.damage -= restored;
    float(hero, "\u751F\u547D +" + restored, "#92ffab");
    sound("prize");
  }
  function drink() {
    if (potionCooldown > 0 || potions <= 0 || state.damage <= 0) return;
    potions--;
    potionCooldown = 3;
    restore(2);
    burst(hero, "#77efa4");
  }
  function evade() {
    if (dashCooldown > 0) return;
    let dx = +keys.has("right") - +keys.has("left"), dy = +keys.has("down") - +keys.has("up");
    if (!(dx || dy) && mark) {
      dx = mark.x - hero.x;
      dy = mark.y - hero.y;
    }
    if (!(dx || dy)) [dx, dy] = axis[hero.dir];
    const k = 1 / Math.hypot(dx, dy);
    dash = { dx: dx * k, dy: dy * k, left: 0.16 };
    dashCooldown = 1.4;
    hero.immune = Math.max(hero.immune, 0.3);
    hero.dir = facing(dx, dy);
    swing = null;
    queued = false;
    burst(hero, "#acf7ff");
  }
  function aim2() {
    const range = weapon ? weapon.range : 61;
    let best = null, closest = range;
    for (const s of foes2) {
      const d = distance3(hero, s);
      if (d > range || !clear(hero, s)) continue;
      if (s === mark) return s;
      if (d <= closest) {
        best = s;
        closest = d;
      }
    }
    return best;
  }
  function strike(target2) {
    swing = { age: 0, dir: hero.dir, hit: false, target: target2 };
    reload = weapon ? weapon.cooldown * (hero.level > 1 ? 0.87 : 1) : hero.level > 1 ? 0.35 : 0.42;
    queued = false;
  }
  function damageFoe(s, dx, dy, power, push, color) {
    s.hp -= power;
    s.stun = push < 0 ? 0.32 : 0.18;
    s.wind = 0;
    burst(s, color);
    float(s, "\u2212" + power, "#fff5a7");
    if (s.hp > 0) {
      const recoil = s.boss ? push * 0.2 : push;
      slide(s, dx * recoil, dy * recoil);
      return;
    }
    kills++;
    foes2.splice(foes2.indexOf(s), 1);
    if (s.treasure) {
      const shard = { x: s.x, y: s.y, age: 0, zone: s.zone, boss: !!s.boss };
      drops.push(shard);
      if (mark === s) mark = shard;
    } else {
      if (mark === s) mark = null;
      if (state.damage > 0) restore(1);
    }
    if (kills === 2 && goal > 2) {
      hero.level = 2;
      float(
        { x: hero.x, y: hero.y - 29 },
        weapon ? "\u8FDC\u7A0B\u5F3A\u5316" : "\u5251\u672F\u63D0\u5347",
        "#fff397"
      );
    }
  }
  function impact() {
    let [dx, dy] = axis[swing.dir];
    if (weapon) {
      const target2 = swing.target;
      if (target2 && target2.hp > 0) {
        const d = distance3(hero, target2);
        if (d > 0) {
          dx = (target2.x - hero.x) / d;
          dy = (target2.y - hero.y) / d;
        }
      }
      projectiles.push({
        x: hero.x,
        y: hero.y,
        dx,
        dy,
        angle: Math.atan2(dy, dx),
        kind: weapon.kind,
        left: weapon.range,
        damage: hero.level + (weapon.kind === "orb" ? 1 : 0)
      });
      return;
    }
    for (let i2 = foes2.length - 1; i2 >= 0; i2--) {
      const s = foes2[i2], d = distance3(hero, s);
      if (d > reach || !clear(hero, s)) continue;
      const forward = (s.x - hero.x) * dx + (s.y - hero.y) * dy;
      if (d > 14 && forward < 0.38 * d) continue;
      damageFoe(s, dx, dy, hero.level, 13, "#f6c955");
    }
  }
  function missileHit(p, s) {
    damageFoe(s, p.dx, p.dy, p.damage, weapon.push, weapon.color);
    if (p.kind !== "orb") return;
    fx.push({
      x: p.x,
      y: p.y,
      radius: 74,
      life: 0.23,
      max: 0.23,
      color: weapon.color
    });
    for (let j = foes2.length - 1; j >= 0; j--) {
      const other = foes2[j], d = distance3(other, p);
      if (other === s || d > 74 || !clear(p, other)) continue;
      damageFoe(
        other,
        (other.x - p.x) / (d || 1),
        (other.y - p.y) / (d || 1),
        1,
        8,
        weapon.color
      );
    }
  }
  function flight(dt) {
    for (let i2 = projectiles.length - 1; i2 >= 0; i2--) {
      const p = projectiles[i2];
      const step = Math.min(p.left, weapon.speed * dt);
      let along = step, hit = null;
      for (const s of foes2) {
        const dx = s.x - p.x, dy = s.y - p.y;
        const projection = dx * p.dx + dy * p.dy;
        const radius = s.boss ? 33 : s.elite ? 23 : 19;
        const delta = radius * radius - (dx * p.dy - dy * p.dx) ** 2;
        if (delta < 0) continue;
        const half = Math.sqrt(delta);
        if (projection + half < 0) continue;
        const entry = Math.max(0, projection - half);
        if (entry <= along && clear(p, s)) {
          along = entry;
          hit = s;
        }
      }
      const next = { x: p.x + p.dx * along, y: p.y + p.dy * along };
      if (!clear(p, next)) {
        burst(p, weapon.color);
        projectiles.splice(i2, 1);
        continue;
      }
      p.x = next.x;
      p.y = next.y;
      p.left -= along;
      if (hit) missileHit(p, hit);
      if (hit || p.left <= 0) projectiles.splice(i2, 1);
    }
  }
  function stepHero(dt) {
    if (pressOrigin && !pressOrigin.locked) {
      pressOrigin.age += dt;
      if (pressOrigin.age > 0.18) {
        const { x, y } = pressOrigin;
        mark = ground(x + camera.x, y + camera.y);
      }
    }
    hero.immune = Math.max(0, hero.immune - dt);
    reload = Math.max(0, reload - dt);
    const dx = +keys.has("right") - +keys.has("left"), dy = +keys.has("down") - +keys.has("up");
    const before = { x: hero.x, y: hero.y };
    const dodging = !!dash;
    if (dash) {
      let travel = Math.min(dt, dash.left) * 640;
      while (travel > 0) {
        const step = Math.min(4, travel);
        slide(hero, dash.dx * step, dash.dy * step);
        travel -= step;
      }
      dash.left -= dt;
      if (dash.left <= 0) dash = null;
    } else if (dx || dy) {
      const step = pace * dt / Math.hypot(dx, dy);
      slide(hero, dx * step, dy * step);
    } else if (mark) {
      const d = distance3(hero, mark);
      const target2 = foes2.includes(mark);
      const zone = target2 ? weapon ? weapon.range * 0.76 : 49 : mark === fairy ? 45 : 2;
      if (d > zone || !clear(hero, mark)) {
        if (clear(hero, mark)) turn = null;
        else if (!turn || distance3(hero, turn) < 0.1 || !clear(hero, turn)) {
          turn = waypoint(hero, mark);
          if (!turn) mark = null;
        }
        if (mark) walk(hero, turn || mark, pace * dt);
      } else if (!target2) mark = null;
    }
    const moved = distance3(hero, before);
    if (moved > 1e-3) {
      walked += moved;
      hero.frame = Math.floor(walked / 14) % 4;
      if (!swing) hero.dir = facing(hero.x - before.x, hero.y - before.y);
    } else hero.frame = 0;
    if (!peaceful && !dodging && !swing && reload <= 0 && (queued || keys.has("attack") || touch)) {
      const target2 = aim2();
      if (queued || keys.has("attack") || target2) {
        if (target2 && (weapon || touch || !dx && !dy))
          hero.dir = facing(target2.x - hero.x, target2.y - hero.y);
        strike(target2);
      }
    }
    if (swing) {
      swing.age += dt;
      if (!swing.hit && swing.age >= 0.085) {
        swing.hit = true;
        impact();
      }
      if (swing.age >= 0.25) swing = null;
    }
    const close = distance3(hero, fairy) < 68;
    if (close && !near) {
      near = true;
      greet();
    }
    near = close;
  }
  function stepFoe(s, dt) {
    s.cool = Math.max(0, s.cool - dt);
    if (s.stun > 0) {
      s.stun -= dt;
      return;
    }
    const d = distance3(hero, s);
    if (s.wind > 0) {
      s.wind -= dt;
      if (s.wind <= 0) {
        s.cool = 1.2;
        if (d <= 49 && hero.immune <= 0 && clear(s, hero)) {
          hero.immune = 1.25;
          const loss = Math.min(strength, (game.hits || 5) - state.damage);
          state.damage += loss;
          sound("hit");
          burst(hero, "#ff8272");
          float(hero, "\u2212" + loss, "#ffbaa1");
          slide(hero, (hero.x - s.x) * 0.4, (hero.y - s.y) * 0.4);
        }
      }
      return;
    }
    if (d < 142 && distance3(hero, s.home) < 200 && clear(s, hero)) {
      if (d > 37) walk(s, hero, (33 + speed * 8 + (s.elite ? 6 : 0)) * dt);
      else if (s.cool <= 0) s.wind = Math.max(0.28, 0.58 - speed * 0.05);
    } else {
      const t = state.time * 0.7 + s.offset;
      const home = {
        x: s.home.x + Math.sin(t) * 15,
        y: s.home.y + Math.cos(t * 1.3) * 10
      };
      if (clear(s, home)) walk(s, home, 22 * dt);
    }
  }
  function update(dt) {
    ttl -= dt;
    healDelay -= dt;
    dashCooldown = Math.max(0, dashCooldown - dt);
    potionCooldown = Math.max(0, potionCooldown - dt);
    stepHero(dt);
    flight(dt);
    for (const s of foes2) stepFoe(s, dt);
    follow(dt);
    for (let i2 = drops.length - 1; i2 >= 0; i2--) {
      const p = drops[i2];
      p.age += dt;
      if (p.age < 0.22 || !clear(hero, p)) continue;
      if (distance3(hero, p) < 78) walk(p, hero, 230 * dt);
      if (distance3(hero, p) < 23) {
        if (mark === p) mark = null;
        drops.splice(i2, 1);
        state.score++;
        if (!p.boss && state.score < goal && !drops.length && !foes2.some((s) => s.treasure))
          startWave();
        sound("prize");
        burst(hero, "#6ef6ff");
        float(hero, p.boss ? "\u83B7\u5F97\u661F\u95E8\u4FE1\u7269" : name + " +1", "#a3ffff");
      }
    }
    for (let i2 = fx.length - 1; i2 >= 0; i2--) {
      const p = fx[i2];
      p.life -= dt;
      if (p.life <= 0) {
        fx.splice(i2, 1);
        continue;
      }
      if (p.label) p.y -= 43 * dt;
      else if (!p.radius) {
        p.x += dt * p.dx;
        p.y += dt * p.dy;
        p.dy += 225 * dt;
      }
    }
  }
  function draw(c) {
    const t = state.time;
    paintRegion(c, t, camera, game);
    c.save();
    c.translate(-camera.x, -camera.y);
    const visible = (p) => p.x > camera.x - 64 && p.x < camera.x + 1024 && p.y > camera.y - 64 && p.y < camera.y + 620;
    const rect2 = (color, x, y, w, h) => {
      c.fillStyle = color;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    };
    function ring(x, y, radius, color) {
      for (let i2 = 0; i2 < 24; i2++) {
        const a = i2 * Math.PI / 12;
        rect2(
          color,
          x + Math.cos(a) * radius - 2,
          y + Math.sin(a) * radius - 1,
          4,
          3
        );
      }
    }
    const label = (str, x, y, size2, color, w) => {
      c.font = "bold " + size2 + "px sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.lineWidth = 4;
      c.strokeStyle = "#19243c";
      c.strokeText(str, x, y, w);
      c.fillStyle = color;
      c.fillText(str, x, y, w);
    };
    if (mark) {
      const x = Math.round(mark.x), y = Math.round(mark.y + 20), r = 14 + Math.round(3 * Math.cos(9 * t));
      for (let i2 = -1; i2 <= 1; i2 += 2)
        for (let j = -1; j <= 1; j += 2) {
          rect2("#fff8a5", x + i2 * r - 2, y + j * 6 - 2, 4, 4);
          rect2("#fff8a5", x + i2 * (r - 5) - 2, y + j * 9 - 2, 5, 3);
        }
    }
    for (const p of drops)
      if (visible(p))
        paintRelic(
          c,
          p.x,
          p.y - Math.max(0, 13 * Math.sin(Math.min(1, p.age / 0.22) * Math.PI)),
          38,
          p.boss ? { icon: "key", name: "\u661F\u95E8\u4FE1\u7269" } : item,
          t
        );
    for (const s of foes2) {
      if (s.wind > 0 && visible(s)) {
        ring(s.x, s.y + 16, 49, Math.floor(t * 12) % 2 ? "#fff4a9" : "#ff795e");
      }
    }
    if (dash) {
      for (let i2 = 1; i2 <= 3; i2++) {
        c.globalAlpha = 0.44 - i2 * 0.1;
        paintAdventurer(
          c,
          hero.x - dash.dx * i2 * 10,
          hero.y - dash.dy * i2 * 10,
          60,
          role,
          hero.dir,
          hero.frame,
          0
        );
      }
      c.globalAlpha = 1;
    }
    for (const p of [hero, fairy, ...foes2].sort((a, b) => a.y - b.y)) {
      if (!visible(p)) continue;
      const x = Math.round(p.x), y = Math.round(p.y);
      if (p === hero) {
        if (hero.immune > 0 && Math.floor(hero.immune * 10) % 2)
          c.globalAlpha = 0.58;
        paintAdventurer(
          c,
          x,
          y,
          60,
          role,
          swing?.dir || hero.dir,
          hero.frame,
          swing ? swing.age / 0.25 : 0
        );
        c.globalAlpha = 1;
      } else if (p === fairy) paintFairy(c, x, y, 52, t);
      else {
        const size2 = p.boss ? 88 : p.elite ? 55 : 48;
        if (p.stun > 0) c.globalAlpha = 0.68;
        paintFoe(c, x, y, size2, foe, t + p.offset, p.elite);
        c.globalAlpha = 1;
        const barY = y - (p.boss ? 48 : 31);
        if (p.wind > 0) label("!", x, barY - 14, 23, "#ffbd7a", 20);
        else if (p.treasure) paintRelic(c, x, barY - 17, 26, item, t);
        const stride = p.boss ? 8 : 12, w = p.max * stride + 2;
        rect2("#2a233a", x - w / 2, barY, w, 7);
        for (let j = 0; j < p.hp; j++)
          rect2(
            p.stun > 0 ? "#fff1b8" : "#ff7968",
            x - w / 2 + 2 + j * stride,
            barY + 2,
            stride - 2,
            3
          );
      }
    }
    for (const p of projectiles) {
      if (!visible(p)) continue;
      for (let i2 = 1; i2 <= 4; i2++) {
        c.globalAlpha = 1 - i2 * 0.19;
        rect2(
          weapon.color,
          p.x - p.dx * i2 * 6 - 1,
          p.y - p.dy * i2 * 6 - 1,
          5 - i2,
          5 - i2
        );
      }
      c.globalAlpha = 1;
      paintMissile(c, p.x, p.y, p.angle, role, t);
    }
    if (!game.story && ttl > 0) {
      const w = clamp2(speech.length * 18 + 26, 130, 386);
      const x = fairy.x + 20 - w / 2, y = fairy.y - 63;
      rect2("#242337", x - w / 2, y - 16, w, 32);
      rect2("#242337", x - w / 2 + 4, y - 20, w - 8, 40);
      rect2("#242337", fairy.x - 7, y + 20, 14, 5);
      rect2("#242337", fairy.x - 3, y + 25, 6, 4);
      label(speech, x, y, 17, "#fff5c8", w - 16);
    } else if (!game.story)
      label(
        "!",
        fairy.x,
        fairy.y - 39 + Math.sin(3 * t) * 3,
        23,
        "#fff494",
        20
      );
    for (const p of fx) {
      c.globalAlpha = Math.min(1, p.life / p.max * 3);
      if (p.label) label(p.label, p.x, p.y, 18, p.color, 148);
      else if (p.radius)
        ring(p.x, p.y, p.radius * (1 - p.life / p.max), p.color);
      else rect2(p.color, p.x, p.y, p.size, p.size);
    }
    c.restore();
  }
  function key(k, down) {
    const action = buttons[k.toLowerCase()];
    if (!action || peaceful && action === "attack") return;
    if (down) {
      if (keys.has(action)) return;
      keys.add(action);
      if (action === "dash") return evade();
      if (action === "drink") return drink();
      pressOrigin = null;
      touch = false;
      mark = null;
      if (action === "attack") queued = true;
    } else keys.delete(action);
  }
  function target(x, y, select) {
    touch = true;
    turn = null;
    const p = { x, y };
    if (select && distance3(p, fairy) < 45) {
      mark = fairy;
      greet();
      return;
    }
    const obj = select && foes2.concat(drops).filter(
      (o) => distance3(o, p) < 47 || o.treasure && distance3(o, { x, y: y + (o.boss ? 65 : 48) }) < 24
    ).sort((a, b) => distance3(a, p) - distance3(b, p))[0];
    mark = obj || ground(x, y);
  }
  function release() {
    keys.clear();
    mark = null;
    pressOrigin = null;
    touch = false;
    queued = false;
  }
  function interrupt() {
    release();
    swing = dash = turn = null;
    projectiles.length = fx.length = 0;
    reload = 0;
  }
  function spawnBoss() {
    if (peaceful) return false;
    interrupt();
    foes2.length = drops.length = 0;
    spawn(vaults[2], 2);
    Object.assign(foes2[0], { boss: true, hp: 12, max: 12 });
    return true;
  }
  function jumpTo(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    interrupt();
    Object.assign(hero, ground(x, y), { frame: 0 });
    near = false;
    follow(0, true);
  }
  function checkpoint() {
    return {
      x: hero.x,
      y: hero.y,
      remaining: [
        ...foes2.filter((o) => o.treasure && !o.boss).map(({ zone, x, y }) => ({ zone, x, y, drop: false })),
        ...drops.filter((o) => !o.boss).map(({ zone, x, y }) => ({ zone, x, y, drop: true }))
      ]
    };
  }
  function restoreProgress(score, saved) {
    interrupt();
    foes2.length = drops.length = 0;
    state.score = Math.max(0, Math.floor(Number(score) || 0));
    if (!peaceful) {
      kills = state.score;
      hero.level = kills >= 2 && goal > 2 ? 2 : 1;
    }
    if (saved) jumpTo(saved.x, saved.y);
    if (state.score < goal) {
      if (!peaceful) for (const pad of patrols) spawn(pad, -1);
      const targets = saved?.remaining;
      const cap = peaceful && goal >= 4 ? 4 : 3;
      const expected = Math.min(cap - state.score % cap, goal - state.score);
      if (Array.isArray(targets) && targets.length === expected && new Set(targets.map((v) => v?.zone)).size === expected && targets.every(
        (v) => v && Number.isInteger(v.zone) && v.zone >= 0 && v.zone < cap && Number.isFinite(v.x) && Number.isFinite(v.y) && typeof v.drop === "boolean" && (!peaceful || v.drop)
      )) {
        for (const { x, y, zone, drop } of targets) {
          if (drop) drops.push({ ...ground(x, y), age: 1, zone });
          else spawn([x, y], zone);
        }
      } else startWave();
    }
    ttl = 0;
  }
  return {
    update,
    draw,
    spawnBoss,
    jumpTo,
    restoreProgress,
    checkpoint,
    key,
    release,
    navigate(x, y) {
      pressOrigin = null;
      target(x, y, true);
    },
    down(x, y) {
      target(x + camera.x, y + camera.y, true);
      pressOrigin = {
        x,
        y,
        age: 0,
        locked: mark === fairy || foes2.includes(mark) || drops.includes(mark)
      };
    },
    move(x, y) {
      if (pressOrigin && (pressOrigin.dragging || distance3(pressOrigin, { x, y }) >= 9)) {
        pressOrigin = { x, y, age: 1, locked: false, dragging: true };
        target(x + camera.x, y + camera.y, false);
      }
    },
    up() {
      if (pressOrigin && !pressOrigin.locked && pressOrigin.age > 0.18)
        mark = null;
      pressOrigin = null;
    },
    snapshot() {
      return {
        camera: { ...camera },
        peaceful,
        potions,
        potionCooldown,
        dashCooldown,
        dashing: !!dash,
        projectiles: projectiles.map((p) => ({ ...p })),
        hero: { ...hero },
        fairy: { ...fairy },
        enemies: foes2.map(
          ({ x, y, id, hp, max: max2, elite, wind, zone, treasure, boss }) => ({
            max: max2,
            boss: !!boss,
            zone,
            treasure,
            x,
            y,
            id,
            hp,
            elite,
            wind
          })
        ),
        drops: drops.map((p) => ({ ...p })),
        kills,
        slashing: !!swing && !weapon,
        attacking: !!swing,
        mark: mark ? { x: mark.x, y: mark.y } : null,
        speech: !game.story && ttl > 0 ? speech : ""
      };
    }
  };
}

// src/ai/journey.js
var gate = { x: 1450, y: 810 };
var dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function checkpointFor(game, host) {
  if (!game.story) return null;
  const p = host.loadCheckpoint?.();
  if (!p || !Number.isInteger(p.score) || p.score < 0 || p.score > game.goal)
    return null;
  if (p.score < game.goal) return p.stage === "collect" ? p : null;
  if (p.stage === "return" || !game.peaceful && ["gate", "boss"].includes(p.stage))
    return p;
  return null;
}
function journey(game, board, state, host, saved) {
  let stage = game.story ? saved?.stage || "intro" : "free", pulse, cooldown = 1.6;
  const guide = board.snapshot().fairy;
  const item = game.objects.find((o) => o.effect === "score")?.name || "\u6708\u6676";
  const hostile = game.objects.find((o) => o.effect === "harm")?.name;
  const save = () => {
    if (!game.story) return;
    host.saveCheckpoint?.(
      stage === "done" || stage === "intro" ? null : { stage, score: state.score, ...board.checkpoint() }
    );
  };
  function enter(next) {
    stage = next;
    if (next === "gate" || next === "return") board.restoreProgress(game.goal);
    if (next === "boss") {
      board.jumpTo(gate.x - 145, gate.y + 84);
      board.spawnBoss();
      board.navigate(gate.x, gate.y);
      state.damage = 0;
    }
    if (next === "done") board.release();
    save();
  }
  if (saved) {
    board.restoreProgress(saved.score, saved);
    if (stage === "return" && !Number.isFinite(saved.x))
      board.jumpTo(gate.x, gate.y);
    if (stage === "boss") enter(stage);
  }
  const targets = (s) => {
    if (stage === "return" || stage === "intro") return [guide];
    if (stage === "gate") return [gate];
    return [...s.drops, ...s.enemies.filter((e) => e.treasure || e.boss)].sort(
      (a, b) => dist(a, s.hero) - dist(b, s.hero)
    );
  };
  function interact() {
    if (stage === "intro") {
      enter("collect");
      host.sound?.("prize");
      return;
    }
    const s = board.snapshot(), t = targets(s)[0];
    if (t) board.navigate(t.x, t.y);
  }
  function update(dt) {
    if (stage === "intro") return;
    const was = state.score;
    board.update(dt);
    if (stage === "free") return;
    if (stage === "collect") {
      if (state.score >= game.goal) enter(game.peaceful ? "return" : "gate");
      else if (state.score !== was) save();
      return;
    }
    const s = board.snapshot();
    if (stage === "gate" && dist(s.hero, gate) < 75) enter("boss");
    else if (stage === "boss") {
      if (state.score > game.goal) {
        pulse = null;
        enter("return");
        return;
      }
      if (!s.enemies.length) {
        pulse = null;
        return;
      }
      cooldown -= dt;
      if (cooldown <= 0) {
        pulse = { x: s.hero.x, y: s.hero.y, time: 1.25 };
        cooldown = 3.1;
      }
      if (pulse && (pulse.time -= dt) <= 0) {
        if (dist(s.hero, pulse) < 82 && !s.hero.immune && !s.dashing) {
          state.damage++;
          host.sound?.("hit");
        }
        pulse = null;
      }
    } else if (stage === "return" && dist(s.hero, guide) < 67) enter("done");
  }
  function scene() {
    const s = board.snapshot(), goals = targets(s), next = goals[0];
    const task = stage === "return" ? "\u5E26\u56DE" + item + "\uFF0C\u5411\u7CBE\u7075\u4EA4\u4ED8" : stage === "gate" ? "\u8FDB\u5165\u9057\u8FF9\u7684\u661F\u95E8" : stage === "boss" ? s.enemies.length ? "\u51FB\u8D25\u9996\u9886 \xB7 \u7EA2\u5708\u51FA\u73B0\u6309 K" : "\u62FE\u53D6\u9996\u9886\u6389\u843D\u7684\u4FE1\u7269" : stage === "intro" ? "\u542C\u53D6\u7CBE\u7075\u7684\u59D4\u6258" : !next || !s.drops.includes(next) ? "\u51FB\u8D25" + (hostile || "\u5B88\u536B") + "\uFF0C\u627E\u56DE" + item : "\u62FE\u53D6" + item;
    return {
      ...s,
      stage,
      targets: goals,
      task,
      pulse,
      score: state.score,
      time: state.time,
      life: Math.max(0, game.hits - state.damage)
    };
  }
  return {
    scene,
    update,
    interact,
    get stage() {
      return stage;
    },
    get won() {
      return stage === "done" || stage === "free" && state.score >= game.goal;
    }
  };
}

// src/ai/board.js
function createBoard(game, state, rand) {
  const speed = Math.max(1, Math.min(5, Math.round(game.speed) || 3));
  const mode = game.mode;
  const fallback = [
    ["gem", "#5cdaff"],
    ["heart", "#ff7281"],
    ["star", "#ffce42"],
    ["apple", "#ed4635"],
    ["flower", "#fe86dc"],
    ["moon", "#ceaaff"],
    ["carrot", "#ff8727"],
    ["mushroom", "#fd657e"],
    ["bolt", "#ffe874"],
    ["fish", "#60bbff"],
    ["rabbit", "#fcf9ea"],
    ["bee", "#ffc73e"]
  ].map(([icon, color]) => ({ icon, color }));
  const tiles = [];
  for (const t of [...game.objects, ...fallback]) {
    if (t.icon && !tiles.some((p) => p.icon === t.icon)) tiles.push(t);
  }
  const snake = mode === "snake", pairs = mode === "pairs";
  const cols = snake ? 24 : pairs ? speed > 3 ? 6 : 4 : 8;
  const rows = snake ? 13 : pairs ? speed < 3 ? 3 : 4 : 5;
  const count2 = rows * cols;
  const w = snake ? 30 : pairs ? 116 : 80;
  const h = snake ? 30 : pairs ? Math.floor(392 / rows) : 80;
  const ox = Math.round(480 - cols * w / 2), oy = Math.round(298 - rows * h / 2);
  const col = (i2) => i2 % cols, row = (i2) => Math.floor(i2 / cols);
  const cx = (i2) => ox + (col(i2) + 0.5) * w, cy = (i2) => oy + (row(i2) + 0.5) * h;
  function locate(x, y) {
    const a = Math.floor((x - ox) / w), b = Math.floor((y - oy) / h);
    return a >= 0 && b >= 0 && a < cols && b < rows ? b * cols + a : -1;
  }
  function neighbor(i2, dir) {
    const x = col(i2) + dir[0], y = row(i2) + dir[1];
    return x >= 0 && y >= 0 && x < cols && y < rows ? y * cols + x : -1;
  }
  function adjacent(a, b) {
    return Math.abs(col(a) - col(b)) + Math.abs(row(a) - row(b)) === 1;
  }
  const directions = {
    arrowup: [0, -1],
    arrowright: [1, 0],
    arrowdown: [0, 1],
    arrowleft: [-1, 0],
    w: [0, -1],
    d: [1, 0],
    s: [0, 1],
    a: [-1, 0]
  };
  const randomIndex = (n) => Math.min(n - 1, Math.floor(rand() * n));
  function shuffle(items) {
    for (let i2 = items.length - 1; i2 > 0; i2--) {
      const j = randomIndex(i2 + 1);
      [items[i2], items[j]] = [items[j], items[i2]];
    }
    return items;
  }
  let phase = "idle", left = 0, duration = 0, age = 0, idle = 0;
  let cursor = 0, focus = false, selected = -1, touch = null, points = null;
  const grid = Array(count2).fill(-1);
  function animate(next, seconds) {
    phase = next;
    duration = left = seconds;
    idle = 0;
  }
  function progress() {
    return duration ? 1 - Math.max(0, left / duration) : 1;
  }
  function addScore(n, x, y, chain2 = 1) {
    state.score += n;
    const py = snake ? y < 175 ? y + 62 : y - 38 : y;
    points = { n, x, y: Math.max(140, py), chain: chain2, age: 0 };
  }
  const difficulty = () => game.ramp ? Math.min(1, age / game.seconds) : 0;
  const baseKinds = Math.max(
    new Set(game.objects.map((o) => o.icon)).size,
    speed < 2 ? 4 : speed < 5 ? 5 : 6
  );
  const paletteSize = () => baseKinds + Math.floor(difficulty() * 2.5);
  let exchange = [], removed = [], fall = [], hint = [], chain = 0;
  function lines() {
    const hits = /* @__PURE__ */ new Set();
    for (let i2 = 0; i2 < count2; i2++) {
      const v = grid[i2];
      if (v < 0) continue;
      if (col(i2) > 1 && v === grid[i2 - 1] && v === grid[i2 - 2]) {
        hits.add(i2);
        hits.add(i2 - 1);
        hits.add(i2 - 2);
      }
      if (row(i2) > 1 && v === grid[i2 - cols] && v === grid[i2 - 2 * cols]) {
        hits.add(i2);
        hits.add(i2 - cols);
        hits.add(i2 - 2 * cols);
      }
    }
    return [...hits];
  }
  function swap(a, b) {
    [grid[a], grid[b]] = [grid[b], grid[a]];
  }
  function nextMove() {
    for (let i2 = 0; i2 < count2; i2++) {
      for (const j of [i2 + 1, i2 + cols]) {
        if (j >= count2 || !adjacent(i2, j) || grid[i2] === grid[j]) continue;
        swap(i2, j);
        const valid = lines().length > 0;
        swap(i2, j);
        if (valid) return [i2, j];
      }
    }
    return [];
  }
  function freshMatch() {
    const kinds = paletteSize();
    for (let attempt = 0; attempt <= 4; attempt++) {
      for (let i2 = 0; i2 < count2; i2++) {
        if (attempt === 4 && i2 < 4) {
          grid[i2] = i2 === 2 ? 1 : 0;
          continue;
        }
        let p = randomIndex(kinds);
        while (col(i2) > 1 && p === grid[i2 - 1] && p === grid[i2 - 2] || row(i2) > 1 && p === grid[i2 - cols] && p === grid[i2 - 2 * cols])
          p = (p + 1) % kinds;
        grid[i2] = p;
      }
      hint = nextMove();
      if (hint.length) return;
    }
  }
  function finishChain() {
    chain = 0;
    hint = nextMove();
    if (hint.length) animate("idle", 0);
    else {
      for (let attempt = 0; attempt < 24; attempt++) {
        shuffle(grid);
        if (lines().length === 0 && (hint = nextMove()).length) break;
      }
      if (!hint.length) freshMatch();
      animate("shuffle", 0.38);
    }
  }
  function checkLine() {
    removed = lines();
    if (!removed.length) {
      if (phase === "swap") {
        swap(...exchange);
        animate("rollback", 0.16);
      } else finishChain();
      return;
    }
    const center2 = (f) => removed.reduce((s, i2) => s + f(i2), 0) / removed.length;
    addScore(removed.length, center2(cx), center2(cy), ++chain);
    animate("burst", 0.21);
  }
  function refill() {
    const kinds = paletteSize();
    for (const i2 of removed) grid[i2] = -1;
    fall = Array(count2).fill(0);
    for (let x = 0; x < cols; x++) {
      let dst = count2 - cols + x;
      for (let j = dst; j >= 0; j -= cols)
        if (grid[j] !== -1) {
          grid[dst] = grid[j];
          fall[dst] = (dst - j) / cols;
          dst -= cols;
        }
      const depth = row(dst) + 1;
      for (let j = dst; j >= 0; j -= cols) {
        grid[j] = randomIndex(kinds);
        fall[j] = depth;
      }
    }
    animate("fall", 0.14 + Math.max(...fall) * 0.055);
  }
  function exchangeTiles(a, b) {
    selected = -1;
    exchange = [a, b];
    swap(a, b);
    animate("swap", 0.16);
  }
  let face2 = [], solved = [], turn = [], turningUp = false;
  function deal() {
    const icons2 = Array.from({ length: count2 / 2 }, (_, i2) => i2);
    grid.splice(0, count2, ...shuffle([...icons2, ...icons2]));
    face2 = Array(count2).fill(false);
    solved = Array(count2).fill(false);
    turn = [];
    selected = -1;
    animate("idle", 0);
  }
  function choose(i2) {
    if (i2 < 0 || phase !== "idle") return;
    if (pairs) {
      if (solved[i2] || face2[i2]) return;
      face2[i2] = true;
      turn = [i2];
      turningUp = true;
      animate("flip", 0.145);
    } else if (selected !== -1 && adjacent(selected, i2))
      exchangeTiles(selected, i2);
    else selected = selected === i2 ? -1 : i2;
  }
  function settleCards() {
    if (!turningUp) {
      selected = -1;
      animate("idle", 0);
      return;
    }
    const i2 = turn[0];
    if (selected < 0) {
      selected = i2;
      animate("idle", 0);
      return;
    }
    turn = [selected, i2];
    selected = -1;
    if (grid[turn[0]] === grid[i2]) {
      solved[turn[0]] = solved[i2] = true;
      addScore(1, cx(i2), cy(i2));
      animate("matched", 0.38);
    } else animate("miss", 0.62 - 0.28 * difficulty());
  }
  let body = [], heading = [1, 0], queue = [], food = -1, fruit = 0, elapsed = 0, grace = 0;
  const baseInterval = [0, 0.32, 0.26, 0.215, 0.173, 0.135][speed];
  const edible = game.objects.filter((t) => t.effect !== "harm");
  function tone(lightness) {
    const raw = parseInt(game.hero.color.slice(1), 16);
    const channels = [16, 8, 0].map(
      (shift) => Math.round((raw >>> shift & 255) * (1 - lightness) + 255 * lightness)
    );
    return "rgb(" + channels.join(",") + ")";
  }
  const scales = snake ? [tone(0.14), tone(0.28), tone(0.46), tone(0.7)] : [];
  function spawnFood() {
    if (body.length === count2) body = body.slice(0, 4);
    const used = new Set(body);
    const available = [];
    for (let i2 = 0; i2 < count2; i2++) if (!used.has(i2)) available.push(i2);
    food = available[randomIndex(available.length)];
  }
  function resetSnake() {
    const middle = Math.floor(rows / 2) * cols + 7;
    body = [middle, middle - 1, middle - 2, middle - 3];
    heading = [1, 0];
    queue = [];
    elapsed = 0;
    grace = 1;
    if (food < 0 || body.includes(food)) spawnFood();
  }
  function steer(dir) {
    const last = queue[queue.length - 1] || heading;
    if (queue.length < 2 && dir[0] * last[0] + dir[1] * last[1] === 0)
      queue.push(dir);
    grace = 0;
  }
  function crawl(dt) {
    if (grace > 0) {
      grace -= dt;
      return;
    }
    const interval = baseInterval * (1 - 0.34 * difficulty());
    elapsed += dt;
    while (elapsed >= interval) {
      elapsed -= interval;
      if (queue.length) heading = queue.shift();
      const next = neighbor(body[0], heading);
      if (next < 0 || body.slice(0, -1).includes(next)) {
        state.damage++;
        resetSnake();
        animate("respawn", 0.65);
        return;
      }
      body.unshift(next);
      if (next === food) {
        addScore(1, cx(next), cy(next));
        fruit++;
        spawnFood();
        if (state.score >= game.goal) return;
      } else body.pop();
    }
  }
  if (snake) resetSnake();
  else if (pairs) deal();
  else freshMatch();
  function update(dt) {
    if (!Number.isFinite(dt) || dt <= 0) return;
    age += dt;
    idle += dt;
    if (points && (points.age += dt) > 0.74) points = null;
    if (snake) {
      left = Math.max(0, left - dt);
      if (left === 0) phase = "idle";
      crawl(dt);
      return;
    }
    while (phase !== "idle") {
      if (left > dt) {
        left -= dt;
        return;
      }
      dt -= left;
      left = 0;
      switch (phase) {
        case "swap":
          checkLine();
          break;
        case "burst":
          refill();
          break;
        case "fall":
          if (chain < 10) checkLine();
          else {
            chain = 0;
            freshMatch();
            animate("shuffle", 0.38);
          }
          break;
        case "flip":
          settleCards();
          break;
        case "miss":
          for (const i2 of turn) face2[i2] = false;
          turningUp = false;
          animate("flip", 0.145);
          break;
        case "matched":
          if (solved.every(Boolean)) deal();
          else animate("idle", 0);
          break;
        default:
          animate("idle", 0);
      }
      if (state.score >= game.goal) break;
    }
  }
  function down(x, y) {
    idle = 0;
    focus = false;
    const i2 = locate(x, y);
    if (snake) {
      touch = { x, y };
      return;
    }
    if (phase !== "idle" || i2 < 0) return;
    cursor = i2;
    touch = { x, y, i: i2 };
    choose(i2);
    if (phase !== "idle") touch = null;
  }
  function vector(dx, dy) {
    return Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
  }
  function move(x, y) {
    if (!touch || pairs) return;
    const dx = x - touch.x, dy = y - touch.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < (snake ? 18 : 26)) return;
    const dir = vector(dx, dy);
    if (snake) steer(dir);
    else if (phase === "idle") {
      const target = neighbor(touch.i, dir);
      if (target >= 0) exchangeTiles(touch.i, target);
    }
    touch = null;
  }
  function up() {
    if (touch && snake) {
      const dx = touch.x - cx(body[0]), dy = touch.y - cy(body[0]);
      if (Math.abs(dx) + Math.abs(dy) > 8) steer(vector(dx, dy));
    }
    touch = null;
  }
  function key(k, pressed) {
    if (!pressed) return;
    const name = k.toLowerCase().replace(/^key([wasd])$/, "$1");
    const dir = directions[name];
    if (snake) {
      if (dir) steer(dir);
      return;
    }
    focus = true;
    idle = 0;
    if (dir) {
      const i2 = neighbor(cursor, dir);
      if (i2 >= 0) cursor = i2;
    } else if (name === "enter" || name === "numpadenter") choose(cursor);
  }
  function draw(ctx) {
    ctx.save();
    function rect2(x, y, w2, h2, fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w2), Math.round(h2));
    }
    function panel(x, y, w2, h2, fill, c = 5) {
      rect2(x + c, y, w2 - c * 2, h2, fill);
      rect2(x, y + c, c, h2 - 2 * c, fill);
      rect2(x + w2 - c, y + c, c, h2 - 2 * c, fill);
    }
    function glint(x, y, size2, fill) {
      const len = size2 * 3;
      rect2(x - size2 / 2, y - len / 2, size2, len, fill);
      rect2(x - len / 2, y - size2 / 2, len, size2, fill);
    }
    function text(s, x, y, color, size2 = 22) {
      ctx.font = "bold " + size2 + "px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = color;
      ctx.fillText(s, x, y);
    }
    const width = w * cols, height = h * rows;
    panel(ox - 10, oy - 7, width + 20, height + 20, "#081226", 9);
    panel(ox - 9, oy - 9, width + 18, height + 18, "#8291c9", 8);
    panel(ox - 7, oy - 7, width + 14, height + 14, "#354069", 7);
    panel(ox - 4, oy - 4, width + 8, height + 8, "#101c36");
    for (const x of [ox - 5, ox + width + 5]) {
      for (const y of [oy - 5, oy + height + 5]) glint(x, y, 3, "#e9eeff");
    }
    if (snake) {
      for (let i2 = 0; i2 < count2; i2++) {
        const x2 = cx(i2), y2 = cy(i2);
        rect2(
          x2 - w / 2,
          y2 - h / 2,
          w,
          h,
          (row(i2) + col(i2)) % 2 ? "#162847" : "#172d50"
        );
        rect2(x2 - w / 2, y2 - h / 2, 2, 2, "#2f466b");
      }
      const x = cx(food), y = cy(food), foodArt = edible[fruit % edible.length] || tiles[0];
      panel(x - 13, y - 13, 26, 26, "rgba(255,255,255,.10)");
      paintSprite(ctx, foodArt.icon, x, y, 24, foodArt.color, age);
      glint(x + 10, y - 9, 2, "#ffea85");
      for (let i2 = body.length - 1; i2 >= 0; i2--) {
        const x2 = cx(body[i2]), y2 = cy(body[i2]), t = i2 === body.length - 1 ? 10 : 13;
        const scale = grace > 0 ? 0.72 : 1;
        ctx.globalAlpha = scale;
        if (i2) {
          const px = cx(body[i2 - 1]), py = cy(body[i2 - 1]);
          const base = scales[1 + i2 % 2];
          rect2((x2 + px) / 2 - 8, (y2 + py) / 2 - 8, 16, 16, scales[0]);
          panel(x2 - t, y2 - t + 3, t * 2, t * 2, scales[0], 4);
          panel(x2 - t, y2 - t, t * 2, t * 2, base, 4);
          rect2(x2 - t + 4, y2 - t + 2, t, 4, scales[3]);
          rect2(x2 + 3, y2 + 2, 5, 5, scales[0]);
        } else {
          panel(x2 - 15, y2 - 15, 30, 30, "#f4ffc7", 5);
          panel(x2 - 13, y2 - 13, 26, 26, scales[2], 4);
          paintSprite(ctx, game.hero.icon, x2, y2, 27, game.hero.color, age);
          const [dx, dy] = queue[0] || heading;
          for (let k = 0; k < 3; k++) {
            const d = 18 + k * 3;
            const size2 = 13 - k * 4;
            rect2(
              x2 + d * dx - (dx ? 1 : size2 / 2),
              y2 + d * dy - (dy ? 1 : size2 / 2),
              dx ? 3 : size2,
              dy ? 3 : size2,
              scales[3]
            );
          }
        }
        ctx.globalAlpha = 1;
      }
      if (phase === "respawn") {
        panel(430, 232, 100, 40, "#4b182e");
        text("-1", 480, 252, "#ffc7bd");
      }
    } else {
      const step = progress();
      const swapping = phase === "swap" || phase === "rollback";
      const hinting = !pairs && idle > 4.5 && selected === -1 && !focus;
      for (let i2 = 0; i2 < count2; i2++) {
        const x = cx(i2), y = cy(i2), lx = x - w / 2 + 3, ly = y - h / 2 + 3;
        const active = selected === i2, focused = focus && cursor === i2;
        const flash = phase === "rollback" && exchange.includes(i2);
        if (active || focused || flash) {
          panel(
            lx - 3,
            ly - 3,
            w,
            h,
            flash ? "#ff766e" : active ? "#ffda58" : "#e6fbff"
          );
        }
        const back2 = (row(i2) + col(i2)) % 2 ? "#233459" : "#263a63";
        panel(lx, ly, w - 6, h - 6, active ? "#715636" : back2);
        if (hinting && hint.includes(i2)) {
          rect2(lx + 12, ly + 3, w - 30, 4, "#aeff96");
          rect2(lx + 12, ly + h - 13, w - 30, 4, "#aeff96");
        }
        if (pairs) {
          ctx.save();
          ctx.translate(x, y);
          const flipping = phase === "flip" && turn.includes(i2);
          if (flipping) ctx.scale(Math.max(0.03, Math.abs(2 * step - 1)), 1);
          const a = (w - 8) / 2, b = (h - 8) / 2;
          const show = flipping && step < 0.5 ? !face2[i2] : face2[i2];
          if (show) {
            const success = solved[i2];
            const bad = phase === "miss" && turn.includes(i2);
            panel(
              -a,
              -b,
              2 * a,
              2 * b,
              success ? "#208465" : bad ? "#cc5b6a" : "#fff5e0"
            );
            panel(
              -a + 3,
              -b + 3,
              2 * a - 6,
              2 * b - 6,
              success ? "#164e4b" : bad ? "#522137" : "#293964"
            );
            const t = tiles[grid[i2]];
            const popped = success && phase === "matched" && turn.includes(i2);
            const size2 = Math.min(w, h) * (0.65 + (popped ? 0.12 * Math.sin(step * Math.PI) : 0));
            if (success) {
              ctx.globalAlpha = 0.67;
            }
            paintSprite(ctx, t.icon, 0, 0, size2, t.color, age);
            ctx.globalAlpha = 1;
            if (success) {
              const px = a - 20, py = b - 18;
              for (let n = 0; n < 6; n++)
                rect2(px + n * 2, py + (n < 2 ? n : 4 - n) * 2, 4, 4, "#baffac");
            }
          } else {
            panel(-a, -b, 2 * a, 2 * b, "#242965");
            panel(-a, -b, 2 * a, 2 * b - 5, "#717edf");
            panel(-a + 4, -b + 4, 2 * a - 8, 2 * b - 13, "#5053ae");
            panel(-a + 7, -b + 7, 2 * a - 14, 2 * b - 19, "#414493");
            for (const s of [-1, 1]) {
              glint(s * (a - 16), s * (b - 18) - 2, 3, "#91b8ff");
              glint(s * (a - 16), -s * (b - 18) - 2, 2, "#8c8ff7");
            }
            const glyph2 = [
              "01110",
              "11011",
              "00011",
              "00110",
              "00100",
              "00000",
              "00100"
            ];
            for (let r = 0; r < 7; r++)
              for (let c = 0; c < 5; c++)
                if (glyph2[r][c] === "1") {
                  rect2((c - 2) * 6 - 3, (r - 3) * 6 - 4, 6, 6, "#f5efff");
                }
          }
          ctx.restore();
        }
      }
      if (!pairs)
        for (let i2 = 0; i2 < count2; i2++) {
          const v = tiles[grid[i2]];
          let x = cx(i2), y = cy(i2), size2 = 53;
          if (swapping && exchange.includes(i2)) {
            const j = exchange[0] === i2 ? exchange[1] : exchange[0];
            const rest = (1 + Math.cos(Math.PI * step)) * 0.5;
            x += (cx(j) - x) * rest;
            y += (cy(j) - y) * rest;
          }
          if (phase === "fall") {
            y -= fall[i2] * h * (1 - step * step);
            if (y < oy + 20) continue;
          }
          if (phase === "burst" && removed.includes(i2)) {
            size2 *= 1 - step * step;
            for (let k = 0; k < 6; k++) {
              const angle = k * Math.PI / 3 + i2;
              glint(
                x + Math.cos(angle) * step * 32,
                y + Math.sin(angle) * step * 32,
                3,
                "#ffeba3"
              );
            }
          }
          if (phase === "shuffle") size2 *= step;
          if (size2 > 2) {
            if (hinting && hint.includes(i2)) size2 += 4;
            rect2(x - size2 * 0.31, y + size2 * 0.4, size2 * 0.62, 4, "#112340");
            paintSprite(ctx, v.icon, x, y, size2, v.color, age);
          }
        }
      if (phase === "shuffle") {
        panel(387, 274, 186, 46, "#182547");
        text("\u91CD\u65B0\u6D17\u724C", 480, 297, "#c9ff86");
      }
    }
    if (points) {
      const label = (points.chain > 1 ? points.chain + " \u8FDE\u51FB  " : "") + "+" + points.n;
      const half = points.chain > 1 ? 81 : 35;
      const x = Math.max(half + 10, Math.min(950 - half, points.x)), y = points.y - points.age * 38;
      ctx.globalAlpha = Math.min(1, (0.74 - points.age) * 4);
      panel(x - half, y - 18, half * 2, 36, "rgba(11,19,44,.9)");
      text(label, x, y, "#d3ff97", 21);
    }
    ctx.restore();
  }
  return {
    draw,
    update,
    down,
    move,
    up,
    key,
    // A reproducible view for tests and replay. Never reveal face-down cards.
    snapshot() {
      if (snake) return { phase, food, body: body.slice() };
      return { phase, grid: grid.map((v, i2) => pairs && !face2[i2] ? -1 : v) };
    }
  };
}

// src/ai/engine.js
var clamp3 = (v, a, b) => Math.max(a, Math.min(b, v));
var dist2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
var cyan = "#aef6ef";
var lime = "#bafa72";
var red = "#ff9482";
var white2 = "#fffcef";
function mountGame(canvas, game, host) {
  if (game.mode === "open") return mountOpenGame(canvas, game, host);
  const ctx = canvas.getContext("2d");
  const { mode, hero, objects, goal, hits, speed } = game;
  const quest = mode === "quest", armor = mode === "armor", boardMode = isBoard(mode) || armor || quest;
  const fly = mode === "fly", basket = mode === "catch", tap = mode === "tap", shoot = mode === "shoot", survive = mode === "survive";
  const state = { time: 0, score: 0, damage: 0 };
  const player = { x: 480, y: 350 }, keys = {};
  let trip, resume = quest && checkpointFor(game, host), atlasOpen = false, board, phase = "ready", world = [], lasers = [], particles = [], texts = [], timers = {}, pointer, held, immune, shotAt, buffs, remaining, rng2;
  let prior, frameId, scale = 1, dx = 0, dy = 0, disposed = false, dirty = true, lastDraw = -1;
  function rand() {
    rng2 = rng2 * 16807 % 2147483647;
    return rng2 / 2147483647;
  }
  function sound(type) {
    if (host.sound) host.sound(type);
  }
  function phaseTo(value2) {
    if (value2 !== "run") board?.release?.();
    atlasOpen = false;
    phase = value2;
    dirty = true;
    held = false;
    pointer = null;
    for (const k in keys) keys[k] = false;
    if (host.phase) host.phase(value2);
  }
  function start(fresh = false) {
    if (fresh && quest && game.story) {
      host.saveCheckpoint?.(null);
      resume = null;
    }
    rng2 = game.seed;
    phaseTo("run");
    Object.assign(state, { time: 0, score: 0, damage: 0 });
    Object.assign(player, {
      x: fly ? 182 : 480,
      y: basket ? 465 : shoot ? 435 : 296,
      vy: 0
    });
    world = [];
    lasers = [];
    texts = [];
    particles = [];
    timers = {};
    buffs = {};
    immune = 0;
    shotAt = 0;
    remaining = game.seconds;
    if (quest) {
      board = createQuest(game, state, rand, sound);
      trip = journey(game, board, state, host, resume);
    } else if (armor) {
      state.bonusSeconds = 0;
      board = createArmor(game, state, rand, sound);
    } else if (boardMode) board = createBoard(game, state, rand);
    else
      objects.forEach((o, i2) => {
        timers[i2] = 0.3 + i2 * 0.4;
        if (tap || mode === "roam" || survive)
          for (let j = 0; j < (o.effect === "score" ? 3 : 1); j++) spawn(o);
      });
    sound("start");
  }
  function spawn(o) {
    if (world.length >= 42) return;
    const angle = rand() * Math.PI * 2;
    let motion = o.move;
    if ((basket || shoot) && !["wave", "chase"].includes(motion))
      motion = "fall";
    if (fly && motion !== "wave") motion = "left";
    let x = 55 + rand() * 850, y = 106 + rand() * 361;
    if (motion === "fall" || motion === "wave" && !fly) y = 65;
    else if (motion === "left" || fly) x = 980;
    else if (motion === "chase" && !tap) {
      x = rand() > 0.5 ? 25 : 935;
      if (basket || shoot) y = 65;
    } else if (Math.hypot(x - player.x, y - player.y) < 125)
      x = player.x > 480 ? 115 : 845;
    const v = (65 + speed * 24) * (0.75 + rand() * 0.44);
    world.push({
      o,
      x,
      y,
      motion,
      born: state.time,
      angle,
      v,
      vx: v * Math.cos(angle),
      vy: v * Math.sin(angle),
      life: tap ? 3.3 - speed * 0.26 : motion === "chase" ? 8 : 10
    });
  }
  function burst(p, color, label) {
    for (let i2 = 0; i2 < 10; i2++) {
      const a = Math.PI * 2 * i2 / 10;
      particles.push({
        x: p.x,
        y: p.y,
        dx: 95 * Math.cos(a),
        dy: 95 * Math.sin(a),
        age: 0,
        color
      });
    }
    if (label) texts.push({ x: p.x, y: p.y, text: label, age: 0, color });
  }
  function hit(p) {
    if (immune > 0 || buffs.shield > 0) return;
    state.damage += p.o.value;
    immune = 1.4;
    burst(p, red, "\u2212" + p.o.value + " \u2665");
    sound("hit");
  }
  function interact(p) {
    const { effect: e, value: v } = p.o;
    p.gone = true;
    if (e === "harm") {
      hit(p);
      return;
    }
    let label = effects[e];
    if (e === "score") {
      let n = v * (buffs.double > 0 ? 2 : 1);
      state.score += n;
      label = "+" + n;
    } else if (e === "time") {
      remaining += v;
      label = "+" + v + " \u79D2";
    } else if (e === "heal") {
      state.damage = Math.max(0, state.damage - v);
      label = "+" + v + " \u2665";
    } else if (e === "clear") {
      for (const x of world) if (x.o.effect === "harm") x.gone = true;
    } else buffs[e] = Math.max(v, buffs[e] || 0);
    burst(p, lime, label);
    sound("prize");
  }
  function tapAt(p) {
    const target = world.filter((o) => !o.gone && dist2(o, p) < 39).sort((a, b) => dist2(a, p) - dist2(b, p))[0];
    if (target) interact(target);
  }
  function step(dt) {
    const boost = game.ramp ? 1 + Math.min(1, state.time / game.seconds) * 0.58 : 1;
    const s = dt * (buffs.freeze > 0 ? 0.4 : 1) * boost;
    for (const k in buffs) buffs[k] -= dt;
    immune -= dt;
    const ax = +(keys.arrowright || keys.d || false) - +(keys.arrowleft || keys.a || false), ay = +(keys.arrowdown || keys.s || false) - +(keys.arrowup || keys.w || false);
    if (fly) {
      player.vy = clamp3(
        player.vy + dt * (held || keys[" "] || keys.arrowup || keys.w ? -820 : 680),
        -285,
        285
      );
      player.y += player.vy * dt;
    } else if (pointer && !tap) {
      const len = Math.max(0.01, dist2(player, pointer)), n = Math.min(1, dt * 560 / len);
      player.x += (pointer.x - player.x) * n;
      if (!basket) player.y += (pointer.y - player.y) * n;
    } else {
      player.x += ax * dt * 390;
      if (!basket) player.y += ay * dt * 390;
    }
    player.x = clamp3(player.x, 28, 932);
    player.y = clamp3(player.y, 95, 501);
    if (shoot && state.time >= shotAt) {
      lasers.push({ x: player.x, y: player.y - 13 });
      shotAt = state.time + 0.17;
    }
    for (const b of lasers) b.y -= dt * 620;
    objects.forEach((o, i2) => {
      timers[i2] -= dt * boost;
      if (timers[i2] <= 0) {
        const active = world.filter((p) => p.o === o).length;
        if (active < (o.effect === "score" ? 10 : 6)) spawn(o);
        timers[i2] = (0.85 + 0.27 * rand()) * (o.effect === "score" ? Math.min(
          4 / o.rate,
          game.seconds * o.value / Math.max(1, goal) * 0.63
        ) : o.effect === "harm" ? 4.7 / o.rate : 7 / o.rate);
        timers[i2] = Math.max(0.27, timers[i2]);
      }
    });
    for (const p of world) {
      if (p.gone) continue;
      const o = p.o, d = dist2(p, player), age = state.time - p.born;
      const m = p.motion;
      const v = p.v * s * (tap ? 0.55 : 1);
      if (buffs.magnet > 0 && o.effect === "score" && d < 220 && !tap) {
        p.x += (player.x - p.x) * dt * 6;
        p.y += (player.y - p.y) * dt * 6;
      } else if (m === "chase") {
        const step2 = Math.min(1, v * 0.72 / Math.max(1, d));
        p.x += (player.x - p.x) * step2;
        p.y += (player.y - p.y) * step2;
      } else if (m === "fall" || m === "wave" && !fly) {
        p.y += v;
        if (m === "wave")
          p.x = clamp3(p.x + Math.sin(age * 4 + p.angle) * v * 0.9, 24, 936);
      } else if (m === "left" || fly) {
        p.x -= v * 1.65;
        if (m === "wave")
          p.y = clamp3(p.y + Math.sin(age * 4) * v * 0.7, 95, 500);
      } else if (m === "drift" || m === "bounce") {
        const rate = m === "drift" ? 0.34 : 1;
        p.x += p.vx * s * rate;
        p.y += p.vy * s * rate;
        if (p.x < 25 || p.x > 935) p.vx *= -1;
        if (p.y < 90 || p.y > 499) p.vy *= -1;
      }
      if (age > p.life || p.y > 560 || p.x < -25) {
        p.gone = true;
        continue;
      }
      if (shoot && (o.effect === "score" || o.effect === "harm")) {
        const b = lasers.find((b2) => !b2.gone && dist2(p, b2) < 25);
        if (b) {
          b.gone = true;
          if (o.effect === "score") interact(p);
          else {
            p.gone = true;
            burst(p, cyan, "");
          }
          continue;
        }
        if (dist2(p, player) < 37) {
          hit({ ...p, o: { value: 1 } });
          p.gone = true;
        }
        continue;
      }
      if (!tap && dist2(p, player) < (basket ? 49 : 39)) interact(p);
    }
    world = world.filter((p) => !p.gone);
    lasers = lasers.filter((b) => !b.gone && b.y > 50);
    for (const p of particles) {
      p.x += p.dx * dt;
      p.y += p.dy * dt;
      p.age += dt;
    }
    particles = particles.filter((p) => p.age < 0.34);
    for (const p of texts) {
      p.y -= dt * 60;
      p.age += dt;
    }
    texts = texts.filter((p) => p.age < 0.85);
  }
  function update(dt) {
    state.time += dt;
    remaining = Math.max(0, remaining - dt);
    if (boardMode) {
      const { score, damage } = state;
      if (quest) trip.update(dt);
      else board.update(dt);
      if (state.bonusSeconds) {
        remaining += state.bonusSeconds;
        state.bonusSeconds = 0;
      }
      if (!armor && !quest && state.score > score) sound("prize");
      if (!armor && !quest && state.damage > damage) sound("hit");
    } else step(dt);
    if (state.damage >= hits) {
      if (quest) resume = checkpointFor(game, host);
      phaseTo("lost");
    } else if (quest ? trip.won : !survive && state.score >= goal) {
      resume = null;
      phaseTo("won");
    } else if (!quest && !remaining) phaseTo(survive ? "won" : "lost");
  }
  function box(x, y, w, h, color, r = 10) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.lineTo(x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.lineTo(x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.lineTo(x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.closePath();
    ctx.fill();
  }
  function text(str, x, y, size2, color = white2, max2 = 880) {
    ctx.font = "bold " + size2 + "px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#090e31";
    ctx.fillText(str, x, y + 3, max2);
    ctx.fillStyle = color;
    ctx.fillText(str, x, y, max2);
  }
  function draw(time) {
    scale = Math.min(canvas.width / 960, canvas.height / 540);
    dx = (canvas.width - scale * 960) / 2;
    dy = (canvas.height - scale * 540) / 2;
    ctx.fillStyle = "#090a1f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(dx, dy);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.rect(0, 0, 960, 540);
    ctx.clip();
    if (quest) {
      if (phase !== "run" && phase !== "pause") {
        ctx.save();
        ctx.scale(0.5, 0.5);
        paintRegion(ctx, time, { x: 0, y: 0, overview: true }, game);
        ctx.restore();
      }
    } else
      paintWorld(
        ctx,
        game.theme,
        phase === "run" ? state.time : time,
        game.seed
      );
    const ready = phase === "ready", running = phase === "run", paused = phase === "pause";
    if (running || paused) {
      if (boardMode) board.draw(ctx);
      else {
        for (const p of world) {
          const alpha = state.time - p.born;
          const size2 = (tap ? 61 : 45) * clamp3(0.42 + alpha * 4, 0.42, 1);
          if (p.o.effect === "harm")
            box(
              p.x - size2 * 0.57,
              p.y - size2 * 0.57,
              size2 * 1.14,
              size2 * 1.14,
              "rgba(255,60,55,.32)"
            );
          paintSprite(
            ctx,
            p.o.icon,
            p.x,
            p.y + Math.sin(alpha * 4) * 2,
            size2,
            p.o.color,
            state.time
          );
        }
        for (const b of lasers) {
          box(b.x - 4, b.y - 12, 8, 22, cyan, 2);
          box(b.x - 2, b.y - 10, 4, 15, white2, 2);
        }
        if (buffs.shield > 0) {
          ctx.strokeStyle = cyan;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(player.x, player.y, 39, 0, 6.284);
          ctx.stroke();
        }
        if (tap) {
          if (!pointer) {
            ctx.strokeStyle = lime;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(player.x, player.y, 33, 0, 6.29);
            ctx.stroke();
          }
        } else if (immune <= 0 || Math.floor(immune * 10) % 2 === 0)
          paintSprite(
            ctx,
            hero.icon,
            player.x,
            player.y,
            basket ? 77 : 62,
            hero.color,
            state.time
          );
        for (const p of particles) box(p.x, p.y, 6, 6, p.color, 1);
        for (const p of texts)
          text(p.text, p.x, clamp3(p.y - 20, 95, 500), 23, p.color, 180);
        let i2 = 0;
        for (const k in buffs)
          if (buffs[k] > 0)
            text(
              effects[k] + " " + Math.ceil(buffs[k]) + "s",
              84 + i2++ * 135,
              90,
              19,
              cyan
            );
      }
      if (quest) drawQuestHud(ctx, box, text, trip.scene(), atlasOpen, game);
      else {
        box(28, 15, 904, 53, "rgba(7,11,35,.8)");
        text(
          survive ? "\u575A\u6301\u751F\u5B58" : state.score + " / " + goal + " " + unit(mode),
          153,
          42,
          25,
          lime,
          220
        );
        text(Math.ceil(remaining) + " \u79D2", 466, 42, 25, white2, 302);
        text(
          ["pairs", "match"].includes(mode) ? modes[mode][0] : "\u2665  " + Math.max(0, hits - state.damage),
          733,
          42,
          23,
          red,
          170
        );
        box(842, 20, 7, 39, white2, 2);
        box(855, 20, 7, 39, white2, 2);
      }
    }
    if (!running) {
      if (!ready) box(0, 0, 960, 540, "rgba(3,4,24,.65)", 0);
      else if (quest) box(0, 0, 960, 540, "rgba(16,37,47,.20)", 0);
      const title = ready ? game.title : paused ? "\u6682\u505C\u4E2D" : phase === "won" ? quest ? game.story ? "\u59D4\u6258\u5B8C\u6210" : "\u6536\u96C6\u5B8C\u6210" : "\u6311\u6218\u6210\u529F" : state.damage >= hits ? "\u751F\u547D\u8017\u5C3D" : "\u65F6\u95F4\u5230";
      const size2 = Math.min(80, 720 / title.length);
      ctx.font = "bold " + size2 + "px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "#161233";
      ctx.lineWidth = 10;
      ctx.lineJoin = "round";
      ctx.strokeText(title, 480, 111, 790);
      ctx.fillStyle = "#e48a61";
      ctx.fillText(title, 480, 116, 790);
      ctx.fillStyle = "#fff6cc";
      ctx.fillText(title, 480, 110, 790);
      if (quest) {
        paintAdventurer(ctx, 480, 240, 142, hero);
        paintFairy(ctx, 330, 237 + Math.sin(time * 2) * 5, 82, time);
        const foe = objects.find((o) => o.effect === "harm");
        if (foe) paintFoe(ctx, 630, 250, 85, foe, time, true);
        else
          paintRelic(
            ctx,
            630,
            240,
            84,
            objects.find((o) => o.effect === "score"),
            time
          );
        box(130, 312, 700, 47, "rgba(19,31,51,.87)", 8);
      } else {
        const shown = objects.slice(0, 4);
        paintSprite(
          ctx,
          hero.icon,
          480,
          242 + Math.sin(time * 2) * 5,
          136,
          hero.color,
          time
        );
        shown.forEach(
          (o, i2) => paintSprite(
            ctx,
            o.icon,
            480 + (i2 % 2 ? 1 : -1) * (175 + Math.floor(i2 / 2) * 135),
            232 + Math.sin(time * 2 + i2 * 3) * 10,
            i2 < 2 ? 69 : 48,
            o.color,
            time
          )
        );
      }
      text(
        ready || paused ? objective(game) : quest && game.story && phase === "won" ? game.peaceful ? "\u7CBE\u7075\u6536\u5230\u4E86\u4F60\u7684\u793C\u7269\uFF0C\u5FAE\u5149\u56DE\u5230\u4E86" + regionNames(game)[0] + "\u3002" : regionNames(game)[0] + "\u7684\u706F\u91CD\u65B0\u4EAE\u8D77\u4E86\u3002\u8C22\u8C22\u4F60\uFF0C" + game.hero.name + "\uFF01" : survive ? "\u575A\u6301\u4E86 " + Math.floor(state.time) + " \u79D2" : "\u672C\u5C40 " + state.score + " / " + game.goal + " " + unit(
          mode,
          objects.find((o) => o.effect === "score")
        ),
        480,
        337,
        25,
        white2,
        quest ? 665 : 880
      );
      box(356, 377, 248, 63, "#08192f");
      box(356, 370, 248, 63, "#5eb07b");
      box(356, 367, 248, 59, lime);
      ctx.fillStyle = "#142324";
      ctx.font = "bold 28px sans-serif";
      ctx.fillText(
        paused ? "\u7EE7\u7EED\u6E38\u620F" : resume ? "\u7EE7\u7EED\u65C5\u7A0B" : ready ? "\u5F00\u59CB\u6E38\u620F" : "\u518D\u73A9\u4E00\u6B21",
        480,
        398
      );
      box(147, 465, 666, 47, "rgba(3,6,22,.6)");
      text(controlsFor(game), 480, 489, 22, white2, 635);
      if (quest && game.story && (resume || paused)) {
        box(630, 376, 172, 49, "#28253d", 6);
        text("\u91CD\u65B0\u5F00\u59CB  R", 716, 400, 20, white2, 155);
      }
    }
    ctx.restore();
    if (host.overlay) host.overlay(phase);
  }
  function frame(stamp) {
    if (disposed) return;
    const now = typeof stamp === "number" ? stamp : Date.now();
    let dt = prior == null ? 0 : clamp3((now - prior) / 1e3, 0, 0.1);
    prior = now;
    if (phase === "run" && !atlasOpen)
      while (dt > 0 && phase === "run") {
        const slice = Math.min(dt, 0.0167);
        update(slice);
        dt -= slice;
      }
    const active = phase === "run" && !atlasOpen;
    if (active || dirty || now - lastDraw >= (phase === "ready" && !host.reduced ? 60 : 600)) {
      draw(host.reduced ? 0 : now / 1e3);
      lastDraw = now;
      dirty = false;
    }
    frameId = host.frame(frame);
  }
  function pause() {
    if (phase === "run") phaseTo("pause");
  }
  function point(x, y) {
    return { x: (x - dx) / scale, y: (y - dy) / scale };
  }
  function toggleAtlas() {
    atlasOpen = !atlasOpen;
    board.release();
    held = false;
    dirty = true;
  }
  function down(x, y) {
    const p = point(x, y);
    if (phase !== "run") {
      if (quest && game.story && (resume || phase === "pause") && p.y >= 376 && p.y <= 425 && p.x >= 630 && p.x <= 802) {
        start(true);
        return;
      }
      if (p.y > 341 && p.y < 456 && p.x > 307 && p.x < 653) {
        if (phase === "pause") phaseTo("run");
        else start();
      }
      return;
    }
    if (quest && atlasOpen) {
      const selected = mapTarget(p, trip.scene());
      toggleAtlas();
      if (selected && trip.stage !== "intro")
        board.navigate(selected.x, selected.y);
      return;
    }
    if (quest && p.y <= 76 && p.x >= 532 && p.x <= 680) {
      toggleAtlas();
      return;
    }
    if (p.y <= 83 && p.x > 800) {
      pause();
      return;
    }
    if (quest) {
      if (trip.stage === "intro") {
        const { camera, fairy } = trip.scene();
        if (p.x >= 65 && p.x <= 896 && p.y >= 395 && p.y <= 518 || Math.hypot(p.x + camera.x - fairy.x, p.y + camera.y - fairy.y) < 68)
          trip.interact();
        return;
      }
      if (p.x >= 15 && p.x <= 355 && p.y >= 428 && p.y <= 523) {
        trip.interact();
        return;
      }
      for (const [x2, k] of game.peaceful ? [[896, "k"]] : [
        [722, "q"],
        [809, "k"],
        [896, "j"]
      ]) {
        if (Math.abs(p.x - x2) <= 41 && p.y >= 435 && p.y <= 524) {
          board.key(k, true);
          board.key(k, false);
          return;
        }
      }
    }
    held = true;
    if (boardMode) board.down(p.x, p.y);
    else if (tap) tapAt(p);
    else pointer = p;
  }
  function move(x, y) {
    if (!held || phase !== "run") return;
    const p = point(x, y);
    if (boardMode) board.move(p.x, p.y);
    else pointer = p;
  }
  function up() {
    if (board && held) board.up();
    held = false;
    if (!tap) pointer = null;
  }
  function key(k, pressed) {
    const n = k.toLowerCase();
    if (quest && phase === "run" && pressed && (n === "m" || atlasOpen && (n === "escape" || n === "p"))) {
      toggleAtlas();
      return;
    }
    if (atlasOpen && n !== "p") return;
    if (pressed && (n === "escape" || n === "p")) {
      if (phase === "run") pause();
      else if (phase === "pause") phaseTo("run");
      return;
    }
    if (phase !== "run") {
      if (pressed && quest && game.story && n === "r" && (resume || phase === "pause")) {
        start(true);
        return;
      }
      if (pressed && (n === "enter" || n === " ")) {
        if (phase === "pause") phaseTo("run");
        else start();
      }
      return;
    }
    if (quest && (trip.stage === "intro" || n === "e")) {
      if (pressed && ["e", "enter", " "].includes(n)) trip.interact();
      return;
    }
    if (boardMode) board.key(k, pressed);
    else {
      if (tap && pressed && ["enter", " "].includes(n)) tapAt(player);
      keys[n] = pressed;
    }
  }
  draw(0);
  frameId = host.frame(frame);
  return {
    down,
    move,
    up,
    key,
    pause,
    get phase() {
      return phase;
    },
    state,
    destroy() {
      disposed = true;
      host.cancel(frameId);
    }
  };
}

// src/ai/browser.js
function bindGame(canvas, game, mountGame2, onPhase, enabled) {
  let audio, pointer;
  function sound(event) {
    if (!enabled() || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      if (audio.state === "suspended") audio.resume().catch(() => {
      });
      const o = audio.createOscillator(), g = audio.createGain(), now = audio.currentTime;
      o.type = "triangle";
      o.frequency.value = event === "hit" ? 160 : event === "start" ? 370 : 760;
      o.frequency.exponentialRampToValueAtTime(
        event === "hit" ? 65 : 1050,
        now + 0.115
      );
      g.gain.value = 0.06;
      g.gain.exponentialRampToValueAtTime(1e-4, now + 0.155);
      o.connect(g);
      g.connect(audio.destination);
      o.start();
      o.stop(now + 0.16);
    } catch {
    }
  }
  const slot = "playdraft:quest:v1:" + JSON.stringify([
    game.seed,
    game.title,
    game.theme,
    game.hero,
    game.objects,
    game.goal,
    game.hits,
    game.speed
  ]);
  const instance = mountGame2(canvas, game, {
    phase: (phase) => {
      canvas.dataset.phase = phase;
      onPhase(phase);
    },
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    frame: (cb) => requestAnimationFrame(cb),
    cancel: (id) => cancelAnimationFrame(id),
    sound,
    loadCheckpoint() {
      try {
        return JSON.parse(localStorage.getItem(slot));
      } catch {
        return null;
      }
    },
    saveCheckpoint(p) {
      try {
        if (p) localStorage.setItem(slot, JSON.stringify(p));
        else localStorage.removeItem(slot);
      } catch {
      }
    }
  });
  canvas.dataset.phase = "ready";
  const abort = new AbortController();
  const listen = (el, event, fn) => el.addEventListener(event, fn, { signal: abort.signal });
  function xy(e) {
    const r = canvas.getBoundingClientRect();
    return [
      (e.clientX - r.left) * canvas.width / r.width,
      (e.clientY - r.top) * canvas.height / r.height
    ];
  }
  listen(canvas, "pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.focus({ preventScroll: true });
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    instance.down(...xy(e));
  });
  listen(canvas, "pointermove", (e) => {
    if (pointer === e.pointerId) instance.move(...xy(e));
  });
  for (const event of ["lostpointercapture", "pointerup", "pointercancel"])
    listen(canvas, event, (e) => {
      if (pointer === e.pointerId) {
        pointer = null;
        instance.up();
      }
    });
  for (const name of ["keydown", "keyup"])
    listen(canvas, name, (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || !(game.mode === "open" && /^[a-z0-9]$/i.test(e.key)) && !/^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|Enter|Escape| |w|a|s|d|p|j|m|e|q|k|r)$/i.test(
        e.key
      ))
        return;
      e.preventDefault();
      if (!e.repeat) instance.key(e.key, name === "keydown");
    });
  listen(canvas, "blur", instance.pause);
  listen(document, "visibilitychange", () => {
    if (document.hidden) instance.pause();
  });
  return {
    instance,
    dispose() {
      abort.abort();
      instance.destroy();
      audio?.close().catch(() => {
      });
    }
  };
}
export {
  bindGame,
  controlsFor,
  mountGame,
  objective
};
