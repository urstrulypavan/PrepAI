const Results = ({ analysis }) => {

    return (

        <pre>
            {JSON.stringify(analysis, null, 2)}
        </pre>

    );

}

export default Results;