import { useAccount } from "@/context/account/AccountContext";
import { ToastContainer } from "react-toastify";
import "./course-test.css";
import useAssessmentTest from "./hook/useAssessmentTest";
import UseQATest from "./hook/useQATest";
import InfoBottomBar from "./learn-test-components/info-bottom-bar/InfoBottomBar";
import LearningTestHeader from "./learn-test-components/LearningTestHeader";
import MCQLearningBody from "./learn-test-components/mcq-learning-body/MCQLearningBody";
import QuesListBoxMobile from "./learn-test-components/ques-list-box/QuesListBoxMobile";
import SubmitTestBtn from "./learn-test-components/submit-test-btn/SubmitTestBtn";
import SubmitTest from "./learn-test-components/submit-test/SubmitTest";

type TestState = ReturnType<typeof UseQATest>;

export default function CourseTest() {
    const { accountMode } = useAccount();

    switch (accountMode) {
        case "exam":
            return <ExamComponent />
        case "skills":
            return <SkillComponent />
        default:
            return null;
    }
}

function ExamComponent() {
    const state = UseQATest();
    return <TestLayout {...state} />
}

function SkillComponent() {
    const state = useAssessmentTest();
    return <TestLayout {...(state as unknown as TestState)} />
}

function TestLayout(t: TestState) {
    return (
        <>
            <div className="tp-page">
                <LearningTestHeader
                    countdownTime={t.QuizTimeLimit}
                    setTimeTakenByUser={t.setTimeTakenByUser}
                    setTestTimeLeftInSec={t.setTestTimeLeftInSec}
                    learningName={t.learningName}
                />
                <div className="tp-layout">
                    <main className="tp-main">
                        <QuesListBoxMobile
                            QueCountList={t.QueCountList}
                            handleSwitchQues={t.handleSwitchQues}
                            current={t.QueCount}
                        />
                        <MCQLearningBody
                            QuizListData={t.QuizListData}
                            QueCount={t.QueCount}
                            total={t.QueCountList.length}
                            hanldeNext={t.handleNext}
                            hanldePrevious={t.handlePrevious}
                            hanldeMarkLater={t.handleMarkLater}
                            selectedAnswer={t.selectedAnswer}
                            setSelectedAnswer={t.setSelectedAnswer}
                            learningName={t.learningName}
                        />
                        <InfoBottomBar statusCount={t.statusCount} />
                        <div className="tp-mobile-submit">
                            <SubmitTestBtn
                                QueProgress={t.QueProgress}
                                handleSubmitQuizz={t.handleSubmitQuiz}
                            />
                        </div>
                    </main>
                    <aside className="tp-side">
                        <SubmitTest
                            QueCountList={t.QueCountList}
                            handleSubmitQuizz={t.handleSubmitQuiz}
                            allScore={0}
                            handleSwitchQues={t.handleSwitchQues}
                            QueProgress={t.QueProgress}
                            current={t.QueCount}
                        />
                    </aside>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}
