const { getAnswer } = require("../core/answer-engine");
const { cleanQuestionLabel } = require("../core/answer-ledger");
const {
    isSponsorshipQuestion,
    isWorkAuthorizationQuestion
} = require("../core/authorization-policy");

const PYTHON_EXPERIENCE = "Yes — I have professional experience with Python for backend services, scripting, and automation, with strongest day-to-day experience in Java and Spring Boot.";
const GO_C_EXPERIENCE = "Yes — professional experience with C++ from coursework and projects; strongest production experience in Java and Python.";
const LINUX_EXPERIENCE = "Yes — I have used Linux for backend development, Docker-based deployments, and production debugging.";
const K8S_EXPERIENCE = "Limited — experience with Docker and CI/CD pipelines; basic familiarity with Kubernetes concepts.";
const CLIENT_EXPERIENCE = "Limited direct C-level client-facing experience; strong stakeholder communication through production support and cross-team collaboration.";
const EMBEDDED_EXPERIENCE = "No direct professional embedded/hardware control experience; strongest in backend APIs and microservices.";
const MOTIVATION = "I am interested in this role because I want to work on meaningful backend problems, build reliable and scalable systems, and contribute quickly in a strong engineering team.";

function draftPendingAnswer(question, profile) {
    const cleaned = cleanQuestionLabel(question);
    const existing = getAnswer(cleaned, profile);
    if (existing) {
        return existing;
    }

    const q = cleaned.toLowerCase();

    if (isWorkAuthorizationQuestion(cleaned) || isSponsorshipQuestion(cleaned)) {
        return null;
    }

    if (/employee at|worked at|worked for|relative that works|competitor of/i.test(q)) {
        return "No";
    }
    if (/when would you be available|expected start date|date available to work/i.test(q)) {
        return profile.noticePeriod || "Immediately";
    }
    if (/work eligibility status/i.test(q)) {
        return "Authorized to work in India without sponsorship";
    }
    if (/^(address|full address|current address)\b/i.test(q)) {
        return profile.streetAddress || `${profile.city}, ${profile.state || ""}, ${profile.country}`.replace(/,\s*,/g, ",").trim();
    }
    if (/additional detail if appropriate/i.test(q)) {
        return "N/A";
    }
    if (/engineering blog influence/i.test(q)) {
        return "Not a significant factor";
    }
    if (/sms|whatsapp/i.test(q)) {
        return "Yes";
    }
    if (/comfortable.*interviews? in english/i.test(q)) {
        return "Yes";
    }
    if (/legally allowed to work in (spain|germany)/i.test(q)) {
        return "No";
    }
    if (/legally permitted to work in the uk/i.test(q)) {
        return "No";
    }
    if (/legally entitled.*employment in canada/i.test(q)) {
        return "No";
    }
    if (/completed secondary education/i.test(q)) {
        return "Yes";
    }
    if (/accurate and truthful|acknowledge that digicert/i.test(q)) {
        return "Yes";
    }
    if (/data is safe with us/i.test(q)) {
        return "Yes";
    }
    if (/best live event/i.test(q)) {
        return "A Coldplay concert — great production and atmosphere.";
    }
    if (/certification and confidentiality.*initialing/i.test(q)) {
        const first = profile.firstName?.[0] || "";
        const last = profile.lastName?.[0] || "";
        return `${first}${last}` || "DN";
    }
    if (/how are you using ai/i.test(q)) {
        return "I use AI tools like Cursor for code assistance, refactoring, and documentation while reviewing all output before use.";
    }
    if (/federal government client/i.test(q)) {
        return "No";
    }
    if (/spa concept/i.test(q)) {
        return "Yes — experience with single-page application concepts through frontend integration work.";
    }
    if (/active professional certifications/i.test(q)) {
        return "N/A";
    }
    if (/^zip\b/i.test(q)) {
        return profile.postalCode || "122010";
    }
    if (/english speaking environment/i.test(q)) {
        return "Yes";
    }
    if (/currently in mumbai/i.test(q)) {
        return "No";
    }
    if (/\.net|c#/i.test(q)) {
        return "Limited — stronger in Java; basic familiarity with C# concepts.";
    }
    if (/\boops\b/i.test(q)) {
        return "Yes";
    }
    if (/certification or completed a course from training/i.test(q)) {
        return "No";
    }
    if (/face to face interview.*offline/i.test(q)) {
        return "Yes — open to travel if required";
    }
    if (/comfortable with occasional communication via call or sms/i.test(q)) {
        return "Yes";
    }
    if (/commit to a full-time schedule/i.test(q)) {
        return "Yes";
    }
    if (/night shift.*pht/i.test(q)) {
        return "No";
    }
    if (/english language ability|cefr/i.test(q)) {
        return "C1 — Fluent";
    }
    if (/^do you speak english\??$/i.test(cleaned)) {
        return "Yes";
    }
    if (/^téléphone$|^telefone$/i.test(cleaned)) {
        return profile.phone;
    }
    if (/applicant privacy acknowledgement/i.test(q)) {
        return "Yes";
    }
    if (/currently hold a clearance/i.test(q)) {
        return "None";
    }
    if (/transcription tool during screening/i.test(q)) {
        return "Yes";
    }
    if (/theme.*interest you the most/i.test(q)) {
        return "Backend APIs and scalable distributed systems";
    }
    if (/greenwich.*office/i.test(q)) {
        return "No — based in India";
    }
    if (/how many years of experience/i.test(q)) {
        return profile.yearsOfExperience || "2";
    }
    if (/comfortable working 5 days from office/i.test(q)) {
        return "No — based in Gurgaon";
    }
    if (/^country$/i.test(cleaned)) {
        return profile.country || "India";
    }
    if (/work preference/i.test(q)) {
        return "Full Remote";
    }
    if (/end date year/i.test(q)) {
        return profile.graduationYear || "2024";
    }
    if (/bachelor's degree or higher/i.test(q)) {
        return "Yes";
    }
    if (/agile and devops tools/i.test(q)) {
        return "Yes";
    }
    if (/aws lambda|dynamodb/i.test(q)) {
        return "Limited — experience with AWS services through backend deployments";
    }
    if (/attracted you to this.*position/i.test(q)) {
        return MOTIVATION;
    }
    if (/primary address in one of the following states/i.test(q)) {
        return "No";
    }
    if (/^state$/i.test(cleaned)) {
        return profile.state || "Haryana";
    }
    if (/mobile messages from us/i.test(q)) {
        return "Yes";
    }
    if (/do you speak german/i.test(q)) {
        return "No";
    }
    if (/consider the full-time office work model/i.test(q)) {
        return "No";
    }
    if (/english level/i.test(q) && !/environment/i.test(q)) {
        return profile.englishLevel || "Fluent";
    }
    if (/most recent company|current \/ most recent company|current \(or most recent\) employer|empresa atual ou anterior/i.test(q)) {
        return profile.currentEmployer || "Deutsche Telekom Digital Labs";
    }
    if (/current title|cargo atual|current professional experience/i.test(q)) {
        return profile.currentTitle || "Software Engineer";
    }
    if (/pretensão salarial|pretensao salarial|expectativa salarial|desired compensation|desired annual|salary requirements|base \(\$usd\)|hourly pay rate|ectc|cctc|last drawn salary|remuneração|remuneracao/i.test(q)) {
        if (/lpa|inr|clt/i.test(q)) {
            return profile.desiredSalaryIndia?.display || "25 LPA INR";
        }
        return profile.desiredSalary?.display || "USD 160,000";
    }
    if (/earliest|availability to start|how soon|start working|notice|disponibilidade de início|join us/i.test(q)) {
        return profile.noticePeriod || "Immediately";
    }
    if (/outstanding offers|existing offers|deadlines|existing processes/i.test(q)) {
        return "No";
    }
    if (/gdpr|privacy|consent|authorize|autoriza|keeping your data safe|review and acknowledge|data policy|candidate privacy|agree to allow/i.test(q)) {
        return "Yes";
    }
    if (/accommodation|reasonable adjustment|accessibility|adaptação|recurso de acessibilidade/i.test(q)) {
        return "None";
    }
    if (/how did you hear|how do you know|source|como soube|others.*specify|if other/i.test(q)) {
        return "LinkedIn";
    }
    if (/english proficiency|proficiência em inglês|proficiencia em ingles|ingles avancado|speak english/i.test(q)) {
        return profile.englishLevel || "Fluent";
    }
    if (/spanish|espanhol|español/i.test(q)) {
        return "Beginner";
    }
    if (/german|mandarin|swedish|filipino citizen/i.test(q)) {
        return "No";
    }
    if (/u\.s\. citizen|us citizen|security clearance|top secret|secret level clearance|polygraph|u\.s\. person|public trust|export control|indicted|defense articles|1324b/i.test(q)) {
        return "No";
    }
    if (/employment eligibility status|eligible to work|right to work|work permanently|legal right to work|autorização para trabalhar|working permit in beijing/i.test(q)) {
        if (/india|bangalore|bangalore, india office/i.test(q)) {
            return "Yes";
        }
        if (/european union|united kingdom|united states|us\b|u\.s\.|canada|beijing|eu\b/i.test(q)) {
            return "No";
        }
        return profile.workAuthorizationByCountry?.India || "Yes";
    }
    if (/referred by|related to|know anyone|parentesco|family member|capco|atwell employee|archer employee/i.test(q)) {
        if (/relationship|parentesco|grau de parentesco|name of relative|nome do parente/i.test(q)) {
            return "N/A";
        }
        return "No";
    }
    if (/driver.?s license|valid drivers license/i.test(q)) {
        return "Yes";
    }
    if (/identify as a woman|se identifica como mulher|woman \?/i.test(q)) {
        return profile.gender === "Female" ? "Yes" : "No";
    }
    if (/se identifica como pessoa negra|race|raça|gênero|gender|identify your sex/i.test(q)) {
        if (/black|negra/i.test(q)) {
            return "No";
        }
        if (/gênero|gender|sex/i.test(q)) {
            return profile.gender || "Female";
        }
        if (/raça|race/i.test(q)) {
            return profile.demographics?.raceEthnicity || "Asian";
        }
    }
    if (/deficiência|disability|pcd/i.test(q)) {
        return "No";
    }
    if (/diplôme|diploma|degree|nível de ensino|year of completion|end-year|ano da data de término|expected to graduate|year of study/i.test(q)) {
        if (/graduate|completion|end-year|término/i.test(q)) {
            return profile.graduationYear || "2024";
        }
        return profile.highestDegree || "Bachelor's Degree";
    }
    if (/internship|hedge fund|proprietary trading|academic institution within the last/i.test(q)) {
        if (/hedge fund|proprietary trading/i.test(q)) {
            return "Yes — interned at Alteryx; no hedge fund or prop trading internship.";
        }
        if (/academic institution/i.test(q)) {
            return "No";
        }
        return "Yes — interned at Alteryx.";
    }
    if (/currently working|currently employed|currently subject to any non/i.test(q)) {
        if (/non.?compete|restrictive covenant/i.test(q)) {
            return "No";
        }
        if (/employee at/i.test(q)) {
            return "No";
        }
        return profile.currentlyEmployed || "Yes";
    }
    if (/meet or exceed the minimum years|meet or exceed the educational requirement|years' of experience required/i.test(q)) {
        return "Yes";
    }
    if (/uiPath|robot kinematics|softjaws|solidworks|semiconductor|ehr integrations|\.net 6|saas experience|aws certification|snowflake|dbt|airflow|angular\b/i.test(q)) {
        if (/uiPath|softjaws|solidworks|semiconductor|ehr|\.net|aws certification|snowflake|dbt|airflow|angular/i.test(q)) {
            return "No";
        }
        if (/robot kinematics/i.test(q)) {
            return "Limited";
        }
        if (/saas/i.test(q)) {
            return "Limited";
        }
    }
    if (/python/i.test(q)) {
        if (/describe|outline|briefly|summary|experience/i.test(q)) {
            return PYTHON_EXPERIENCE;
        }
        if (/3 years|at-least 3 years|strong hands-on/i.test(q)) {
            return "Yes";
        }
        return "Yes";
    }
    if (/typescript|react|javascript|nodejs|golang|go\b|c\+\+|c\/c\+\+|postgres|docker|kubernetes|linux|ceph|kubernetes|compiler|embedded|hardware|kernel|saas backend|distributed storage|observability|packaging|ubuntu|debian|devops|site reliability|customer-facing|presenting information directly to clients/i.test(q)) {
        if (/typescript|react|javascript|nodejs/i.test(q)) {
            return /at-least|proficient|strong/i.test(q) ? "Yes" : "Intermediate";
        }
        if (/golang|go development|go or c/i.test(q)) {
            return profile.goComfortable || "Limited — strongest in Java and Python";
        }
        if (/c\+\+|c\/c\+\+|\bc,\s*rust/i.test(q)) {
            return GO_C_EXPERIENCE;
        }
        if (/postgres|docker|kubernetes|relational databases/i.test(q)) {
            return /kubernetes/i.test(q) ? K8S_EXPERIENCE : "Yes";
        }
        if (/linux|kernel|embedded|hardware|compiler|ceph|observability|packaging|ubuntu|debian|devops|site reliability|standalone services|process confinement|middleware|autonomously on linux devices/i.test(q)) {
            return /embedded|hardware|kernel level|compiler|ceph|process confinement|packaging policy|distribution and\/or packaging/i.test(q)
                ? EMBEDDED_EXPERIENCE
                : LINUX_EXPERIENCE;
        }
        if (/customer-facing|presenting information directly to clients/i.test(q)) {
            return CLIENT_EXPERIENCE;
        }
        if (/saas backend|briefly describe your past experience as a saas backend/i.test(q)) {
            return profile.backendArchitectureExperience || PYTHON_EXPERIENCE;
        }
    }
    if (/aws|azure/i.test(q)) {
        return "Limited — experience with Docker, CI/CD, and cloud-hosted backend deployments";
    }
    if (/computer architecture|memory systems/i.test(q)) {
        return "Yes — from computer science coursework and backend systems work";
    }
    if (/web-based visual graph editing|physical hardware device|motor, sensor, microcontroller/i.test(q)) {
        return "No";
    }
    if (/travel|onsite|office|hybrid|presencial|commute|bgc|austin headquarters|santa clara|san francisco|bangalore|12\.30 pm to 9\.30 pm|days a week in the office|full onsite|working from the office each day|55 hours per week/i.test(q)) {
        if (/bangalore|india office/i.test(q)) {
            return "Yes";
        }
        if (/travel roughly 4 times per month/i.test(q)) {
            return "Yes — open to discussing travel";
        }
        return "No — currently based in Gurgaon, India";
    }
    if (/b2b contract in the eu|travel to london|filipino citizen|avepoint|mandarin|dayshift|end of february|own device|own computer|willing to use your own/i.test(q)) {
        if (/own device|own computer/i.test(q)) {
            return "Yes";
        }
        if (/dayshift|9:30am-6:30pm|avepoint|filipino|mandarin|b2b contract|february or early march/i.test(q)) {
            return "No";
        }
        if (/travel to london/i.test(q)) {
            return "No";
        }
    }
    if (/what specifically interests you|why|draws you|opportunities are you looking for/i.test(q)) {
        return MOTIVATION;
    }
    if (/professional background|key qualifications|career achievements|summary of your professional background/i.test(q)) {
        return profile.additionalInformation || profile.roleDescription;
    }
    if (/references and contact information/i.test(q)) {
        return "Available upon request";
    }
    if (/certifications and licenses/i.test(q)) {
        return "N/A";
    }
    if (/blog|share a link|portfolio|work, please share/i.test(q)) {
        return profile.github || profile.portfolio || "N/A";
    }
    if (/time zone|residential area|where are you|presently located|current place of residence|current residential area|where are you located/i.test(q)) {
        return profile.currentLocation || "Gurgaon, India";
    }
    if (/programming languages are you most familiar with|preferred development environment|ai assistant do you prefer/i.test(q)) {
        if (/ai assistant/i.test(q)) {
            return "Cursor";
        }
        if (/development environment/i.test(q)) {
            return "Linux/macOS with VS Code/Cursor, Java, Python, Docker";
        }
        return profile.coreTechnicalStack;
    }
    if (/high performing team/i.test(q)) {
        return "Clear ownership, strong communication, high standards, and psychological safety.";
    }
    if (/scale\?|building platforms that scale/i.test(q)) {
        return "Reliability/observability and clear service boundaries.";
    }
    if (/convicted of a crime/i.test(q)) {
        return "No";
    }
    if (/heard of atolls|campus presentation|cision|casetify|applied for any roles/i.test(q)) {
        return "No";
    }
    if (/permit do you currently hold|eit or pe|p\.e\. license/i.test(q)) {
        return "No";
    }
    if (/affiliated employer/i.test(q)) {
        return "N/A";
    }
    if (/please confirm the following/i.test(q)) {
        return "Yes";
    }
    if (/plagiarism|ai or other generated content will disqualify/i.test(q)) {
        return "Yes";
    }
    if (/future roles/i.test(q)) {
        return "Yes";
    }
    if (/if yes.*please provide details|if you answered yes|if comfortable, please disclose/i.test(q)) {
        return "N/A";
    }
    if (/if other, please type/i.test(q)) {
        return "N/A";
    }
    if (/vr\/va|bandeira/i.test(q)) {
        return "N/A";
    }
    if (/reason for leaving/i.test(q)) {
        return "Seeking new growth opportunities in backend/software engineering.";
    }
    if (/key achievements/i.test(q)) {
        return profile.careerAccomplishments || profile.exceptionalWorkAnswer;
    }
    if (/describe an embedded linux|describe your experience in go or c|describe your experience with ceph|describe your experience with developing products|describe your experience with safety|describe your experience in ensuring the quality|describe your software engineering qualification|describe your experience within customer-facing|describe your experience with linux and networking|describe your experience writing system services|describe your software development experience in c|where did you gain your most notable|outline your|please describe your experience with kubernetes|please describe your experience of ubuntu|please describe any experience working in operating system kernels|briefly describe your python|briefly describe your past experience/i.test(q)) {
        if (/customer-facing/i.test(q)) {
            return CLIENT_EXPERIENCE;
        }
        if (/kubernetes/i.test(q)) {
            return K8S_EXPERIENCE;
        }
        if (/ubuntu|debian|packaging/i.test(q)) {
            return "Limited Linux packaging experience; stronger in backend service development.";
        }
        if (/notable software development|notable devops/i.test(q)) {
            return profile.exceptionalWorkAnswer;
        }
        if (/embedded|hardware|kernel|safety, cybersecurity|automotive|industrial|quality and correctness|system services|networking software|c, rust, c\+\+|process confinement|standalone services|autonomously on linux|observability tools|cloud-native|highly concurrent|go, and its utilisation|python & go|deploying, configuring, debugging|most recent role as a software engineer/i.test(q)) {
            return /go/i.test(q) ? (profile.goComfortable || GO_C_EXPERIENCE) : PYTHON_EXPERIENCE;
        }
        return profile.additionalInformation;
    }
    if (/select the option that best describes your most recent role/i.test(q)) {
        return "Individual Contributor / Software Engineer";
    }
    if (/delivering features customers/i.test(q)) {
        return "2+ years";
    }
    if (/internship or a permanent/i.test(q)) {
        return "Permanent, full-time opportunity";
    }
    if (/sensitive data|healthcare industry, banking/i.test(q)) {
        return "Limited — backend experience with production systems handling user and operational data.";
    }
    if (/experience working for a software\/ai company/i.test(q)) {
        return "Yes";
    }
    if (/written code for work that directly controlled/i.test(q)) {
        return "No";
    }
    if (/designed softjaws|how many you have designed/i.test(q)) {
        return "N/A";
    }
    if (/anos de experiência/i.test(q)) {
        return profile.yearsOfExperience || "2";
    }
    if (/trabalhou na capco|já trabalhou/i.test(q)) {
        return "No";
    }
    if (/conhecimento avançado.*nodejs|node/i.test(q)) {
        return "Yes";
    }
    if (/if offered a position|reference check/i.test(q)) {
        return "Yes";
    }
    if (/araleZ|offer letter/i.test(q)) {
        return "Yes";
    }

    if (/were you referred for this position/i.test(q)) {
        return "No";
    }
    if (/reasons for your job change/i.test(q)) {
        return "Seeking new growth opportunities in backend/software engineering.";
    }
    if (/how were you referred to dhi/i.test(q)) {
        return "LinkedIn";
    }
    if (/face to face interview.*offline/i.test(q)) {
        return "Yes — open to travel if required";
    }
    if (/what is your level of english/i.test(q)) {
        return profile.englishLevel || "Fluent";
    }
    if (/salary\/rate expectation/i.test(q)) {
        return profile.desiredSalary?.display || "USD 160,000";
    }
    if (/java hands on backend/i.test(q)) {
        return "Intermediate — professional Java/Spring Boot experience";
    }
    if (/ai workflow you improved/i.test(q)) {
        return profile.aiWorkflowStory || profile.aiToolsUsageToday;
    }
    if (/area of expertise.*therapeutic/i.test(q)) {
        return "N/A";
    }
    if (/contact preferences/i.test(q)) {
        return "Email";
    }
    if (/us disclaimer/i.test(q)) {
        return "Yes";
    }
    if (/document policy/i.test(q)) {
        return "Yes";
    }
    if (/국적이 어떻게/i.test(q)) {
        return profile.nationality || "Indian";
    }
    if (/비자가 필요합니까/i.test(q)) {
        return "Yes";
    }
    if (/이름 이름/i.test(q)) {
        return profile.firstName;
    }
    if (/^성 성$/i.test(cleaned)) {
        return profile.lastName;
    }
    if (/^전화$/i.test(cleaned)) {
        return profile.phone;
    }
    if (/relationship:|working org\/team/i.test(q)) {
        return "N/A";
    }
    if (/쿠팡|면접 과정|개인정보|공직자윤리법|친인척과 쿠팡/i.test(q)) {
        if (/거부할 수 있으며, 거부하더라도 채용 과정 진행/i.test(q)) {
            return "Yes";
        }
        if (/거부 시 지원이 불가능|거부 시 지원한 이외/i.test(q)) {
            return "Yes";
        }
        if (/친인척이 전혀 없습니다/i.test(q)) {
            return "Yes";
        }
        if (/취업심사대상자에 해당합니까/i.test(q)) {
            return "No";
        }
        if (/취업제한결정/i.test(q)) {
            return "Yes";
        }
        return "Yes";
    }
    if (/채용 지원 또는 법령상 의무/i.test(q)) {
        return "Yes";
    }

    if (/^(do you|are you|have you|were you|can you|will you|is your|did you)\b/i.test(q)) {
        if (/background check|willing to undergo/i.test(q)) {
            return "Yes";
        }
        if (/relocate if the job requires/i.test(q)) {
            return profile.willingToRelocate || "Yes";
        }
        if (/australian citizen/i.test(q)) {
            return "No";
        }
        if (/legally work in europe|legally work in israel/i.test(q)) {
            return "No";
        }
        if (/complete fluency in english/i.test(q)) {
            return "Yes";
        }
        if (/experience working with the opm|active secret clearance/i.test(q)) {
            return "No";
        }
        if (/non-competition agreement.*crunchyroll|friends or relatives employed by crashplan/i.test(q)) {
            return "No";
        }
        if (/spouse, domestic partner.*cr employee/i.test(q)) {
            return "N/A";
        }
        return null;
    }

    if (/describe|outline|briefly|summary|explain|tell us|what are the two most important/i.test(q)) {
        return profile.additionalInformation || PYTHON_EXPERIENCE;
    }

    return null;
}

function draftPendingAnswers(profile) {
    return draftPendingAnswer;
}

module.exports = {
    draftPendingAnswer,
    draftPendingAnswers
};
