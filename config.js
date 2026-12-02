// ==========================================
// M.4 PREP - Central Configuration File (Full Version)
// ==========================================

// 1. กำหนดค่า Supabase Connection & Admin
const SUPABASE_URL = 'https://jykdmzhqrcdyulztcota.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5a2RtemhxcmNkeXVsenRjb3RhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTg0MjcsImV4cCI6MjEwNTM5NDQyN30.Cz7joFgrCPLFyAhKlUL9azLcExXsskUEoAUBd0yc99E';
const ADMIN_EMAIL = 'admin@m4prep.com';

// สร้าง Supabase Client (ตรวจสอบ SDK ก่อนเรียกใช้)
const _supabase = (typeof supabase !== 'undefined')
    ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

// 2. กำหนดธีม ไอคอน สี และ Keywords ของแต่ละวิชา
const SUBJECT_CONFIG = {
    'math': {
        name: 'คณิตศาสตร์',
        title: 'วิชาคณิตศาสตร์',
        desc: 'รวบรวมเนื้อหา สรุปสูตร และแนวข้อสอบวิชาคณิตศาสตร์ ม.ต้น เพื่อเตรียมสอบเข้า ม.4',
        badgeClass: 'bg-primary text-white',
        textColor: 'text-primary',
        icon: 'fa-calculator',
        bgGradient: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
        keywords: ['math', 'calc', 'algebra', 'คณิต', 'คณิตศาสตร์', 'พีชคณิต', 'เรขาคณิต', 'แคลคูลัส']
    },
    'science': {
        name: 'วิทยาศาสตร์',
        title: 'วิชาวิทยาศาสตร์',
        desc: 'สรุปเนื้อหา ฟิสิกส์ เคมี ชีววิทยา และโลกดาราศาสตร์ ครบจบในที่เดียว',
        badgeClass: 'bg-success text-white',
        textColor: 'text-success',
        icon: 'fa-flask',
        bgGradient: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
        keywords: ['science', 'sci', 'physics', 'chem', 'bio', 'วิทย์', 'วิทยาศาสตร์', 'ฟิสิกส์', 'เคมี', 'ชีวะ', 'ชีววิทยา', 'ดาราศาสตร์']
    },
    'english': {
        name: 'ภาษาอังกฤษ',
        title: 'วิชาภาษาอังกฤษ',
        desc: 'สรุปไวยากรณ์ (Grammar) คำศัพท์ และแนวข้อสอบ Reading / Error Identification',
        badgeClass: 'bg-danger text-white',
        textColor: 'text-danger',
        icon: 'fa-language',
        bgGradient: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
        keywords: ['english', 'eng', 'grammar', 'vocab', 'อังกฤษ', 'ภาษาอังกฤษ']
    },
    'thai': {
        name: 'ภาษาไทย',
        title: 'วิชาภาษาไทย',
        desc: 'หลักภาษาไทย วรรณคดี การอ่านจับใจความ และการวิเคราะห์ภาษา',
        badgeClass: 'bg-warning text-dark',
        textColor: 'text-warning',
        icon: 'fa-book-open',
        bgGradient: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
        keywords: ['thai', 'ไทย', 'ภาษาไทย', 'วรรณคดี', 'หลักภาษา']
    },
    'society': {
        name: 'สังคมศึกษา',
        title: 'วิชาสังคมศึกษา',
        desc: 'ศาสนา หน้าที่พลเมือง เศรษฐศาสตร์ ประวัติศาสตร์ และภูมิศาสตร์',
        badgeClass: 'bg-info text-white',
        textColor: 'text-info',
        icon: 'fa-globe-asia',
        bgGradient: 'linear-gradient(135deg, #0891b2 0%, #0e7490 100%)',
        keywords: ['society', 'soc', 'history', 'geo', 'สังคม', 'สังคมศึกษา', 'ประวัติศาสตร์', 'ภูมิศาสตร์', 'เศรษฐศาสตร์', 'หน้าที่พลเมือง']
    },
    'other': {
        name: 'วิชาทั่วไป',
        title: 'วิชาทั่วไป',
        desc: 'คอร์สเรียนและบทเรียนเสริมทักษะทั่วไป',
        badgeClass: 'bg-secondary text-white',
        textColor: 'text-secondary',
        icon: 'fa-book',
        bgGradient: 'linear-gradient(135deg, #4b5563 0%, #374151 100%)',
        keywords: []
    }
};

// รองรับตัวแปรชื่อตัวพิมพ์เล็กตามโค้ดเดิมในบางหน้า
const subjectConfig = SUBJECT_CONFIG;

// 3. ฟังก์ชันตรวจจับวิชาอัจฉริยะ (ตรวจจาก Object หรือ String)
function getSubjectKey(course) {
    if (!course) return 'other';

    if (typeof course === 'string') {
        const str = course.toLowerCase().trim();
        if (SUBJECT_CONFIG[str]) return str;
        for (const [key, cfg] of Object.entries(SUBJECT_CONFIG)) {
            if (cfg.keywords.some(kw => str.includes(kw))) return key;
        }
        return 'other';
    }

    const fullText = [
        course.subject,
        course.category,
        course.title,
        course.name,
        course.description
    ].filter(Boolean).join(' ').toLowerCase();

    for (const [key, cfg] of Object.entries(SUBJECT_CONFIG)) {
        if (cfg.keywords.some(kw => fullText.includes(kw))) {
            return key;
        }
    }

    return 'other';
}

// แปลงคีย์วิชา ('math') เป็นชื่อภาษาไทย ('คณิตศาสตร์')
function getSubjectThaiName(subjectInput) {
    const key = getSubjectKey(subjectInput);
    return (SUBJECT_CONFIG[key] && key !== 'other')
        ? SUBJECT_CONFIG[key].name
        : String(subjectInput || '').trim();
}

// 4. ฟังก์ชันแปลง URL วิดีโอเป็น Embed URL สำหรับ YouTube (รองรับ watch, youtu.be, shorts และพารามิเตอร์ต่อท้าย)
function formatVideoUrl(url) {
    if (!url) return '';
    const ytMatch = String(url).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch && ytMatch[1]) {
        return `https://www.youtube.com/embed/${ytMatch[1]}`;
    }
    return url;
}

// 5. ฟังก์ชันดึงรายชื่อหัวข้อเรื่อง (Topics) ตามวิชา
async function getTopicsBySubject(subjectName) {
    if (!_supabase || !subjectName) return [];
    const thaiName = getSubjectThaiName(subjectName);
    const searchNames = Array.from(new Set([subjectName.trim(), thaiName].filter(Boolean)));

    const { data, error } = await _supabase
        .from('topics')
        .select('*')
        .in('subject', searchNames)
        .order('id', { ascending: true });

    if (error) {
        console.error('โหลดหัวข้อเรื่องไม่สำเร็จ:', error.message);
        return [];
    }
    return data || [];
}

// 6. ฟังก์ชันดึงรายชื่อชุดข้อสอบ (Exam Sets) ทั้งหมดในวิชานั้นๆ พร้อมจำนวนข้อ
async function getExamSetsBySubject(subjectName) {
    if (!_supabase || !subjectName) return [];
    const thaiName = getSubjectThaiName(subjectName);
    const searchNames = Array.from(new Set([subjectName.trim(), thaiName].filter(Boolean)));

    const { data, error } = await _supabase
        .from('quizzes')
        .select('exam_set, topic')
        .in('subject', searchNames);

    if (error || !data) {
        console.error('โหลดชุดข้อสอบไม่สำเร็จ:', error?.message);
        return [];
    }

    const setMap = {};
    data.forEach(q => {
        const setName = (q.exam_set || q.topic || 'ข้อสอบทั่วไป').trim();
        if (!setMap[setName]) {
            setMap[setName] = { name: setName, count: 0, topics: new Set() };
        }
        setMap[setName].count += 1;
        if (q.topic) setMap[setName].topics.add(q.topic);
    });

    return Object.values(setMap).map(item => ({
        name: item.name,
        count: item.count,
        topics: Array.from(item.topics)
    }));
}

// 7. ฟังก์ชันบันทึกคะแนนสอบลง Supabase (รองรับทั้ง exam_set และ topic)
async function saveExamResult(subject, topic, score, totalQuestions, examSet = null) {
    if (!_supabase) {
        console.error('ไม่พบการเชื่อมต่อ Supabase');
        return { success: false, error: 'Supabase not initialized' };
    }

    const { data: { session } } = await _supabase.auth.getSession();
    if (!session || !session.user) {
        console.warn('ผู้ใช้ยังไม่ได้เข้าสู่ระบบ ข้ามการบันทึกคะแนน');
        return { success: false, error: 'Not logged in' };
    }

    const normalizedSubject = getSubjectKey(subject);
    const finalTopic = topic || 'ข้อสอบรวม';
    const finalExamSet = examSet || finalTopic;

    const { data, error } = await _supabase
        .from('exam_results')
        .insert([{
            user_id: session.user.id,
            subject: normalizedSubject,
            exam_set: finalExamSet,
            topic: finalTopic,
            score: Number(score) || 0,
            total_questions: Number(totalQuestions) || 0
        }]);

    if (error) {
        console.error('บันทึกคะแนนไม่สำเร็จ:', error.message);
        return { success: false, error };
    }

    console.log('บันทึกคะแนนสอบเรียบร้อยแล้ว!');
    return { success: true, data };
}

// 8. ฟังก์ชันอัปเดตข้อสอบ (แก้ปัญหาแก้ไขช้อยส์แล้วไม่เปลี่ยน + เช็กสิทธิ์ RLS อัตโนมัติ)
async function updateQuizQuestion(quizId, quizPayload) {
    if (!_supabase || !quizId) {
        return { success: false, error: 'ไม่พบรหัสข้อสอบหรือการเชื่อมต่อ Supabase' };
    }

    const { data, error } = await _supabase
        .from('quizzes')
        .update(quizPayload)
        .eq('id', quizId)
        .select();

    if (error) {
        console.error('อัปเดตข้อสอบไม่สำเร็จ:', error.message);
        return { success: false, error: error.message };
    }

    if (!data || data.length === 0) {
        return {
            success: false,
            error: 'บันทึกการแก้ไขไม่สำเร็จ (อาจติดสิทธิ์ RLS UPDATE ในตาราง quizzes ของ Supabase หรือไม่พบข้อสอบนี้)'
        };
    }

    return { success: true, data: data[0] };
}

// 9. ฟังก์ชันบันทึก/แก้ไขบทเรียน (รองรับช่อง credit)
async function saveCourseItem(coursePayload, editId = null) {
    if (!_supabase) {
        return { success: false, error: 'Supabase not initialized' };
    }

    const query = editId
        ? _supabase.from('courses').update(coursePayload).eq('id', editId).select()
        : _supabase.from('courses').insert([coursePayload]).select();

    const { data, error } = await query;

    if (error) {
        console.error('บันทึกบทเรียนไม่สำเร็จ:', error.message);
        return { success: false, error: error.message };
    }

    if (!data || data.length === 0) {
        return {
            success: false,
            error: 'บันทึกไม่สำเร็จ (ตรวจสอบสิทธิ์ RLS ของตาราง courses ใน Supabase)'
        };
    }

    return { success: true, data: data[0] };
}

// 10. ฟังก์ชันตัวช่วยจัดการบัญชีผู้ใช้ (Username -> Email และตรวจสอบสิทธิ์ Guest / User / Admin)
function toSystemEmail(rawInput) {
    const clean = String(rawInput || '').trim().toLowerCase();
    return clean.includes('@') ? clean : `${clean}@m4prep.com`;
}

async function getCurrentUserRole() {
    if (!_supabase) {
        return { isLoggedIn: false, isAdmin: false, role: 'guest', user: null };
    }

    try {
        const { data: { session } } = await _supabase.auth.getSession();
        const user = session?.user || null;

        if (!user) {
            return { isLoggedIn: false, isAdmin: false, role: 'guest', user: null };
        }

        let role = localStorage.getItem('user_role') || 'user';
        if (user.email === ADMIN_EMAIL) {
            role = 'admin';
        } else if (role !== 'admin') {
            const { data: profile } = await _supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .maybeSingle();
            if (profile?.role === 'admin') role = 'admin';
        }

        localStorage.setItem('user_email', user.email);
        localStorage.setItem('user_role', role);

        return {
            isLoggedIn: true,
            isAdmin: role === 'admin',
            role: role,
            user: user,
            username: user.email.split('@')[0]
        };
    } catch (err) {
        console.error('ตรวจสอบสถานะผู้ใช้ไม่สำเร็จ:', err);
        return { isLoggedIn: false, isAdmin: false, role: 'guest', user: null };
    }
}