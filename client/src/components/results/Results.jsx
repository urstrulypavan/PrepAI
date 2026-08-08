import ScoreCards from "./ScoreCards";


const Results = ({ analysis }) => {

    return (
        <>
            <ScoreCards
                matchScore={analysis.text.matchScore}
                matchLevel={analysis.text.matchLevel}
                atsScore={analysis.text.atsScore}
            />
        </>

    );

}

export default Results;