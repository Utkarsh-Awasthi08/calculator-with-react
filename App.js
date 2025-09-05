function Calculator() {
    const [num, setnum] = React.useState({
        curr: "0",
        total: "0",
        isInitial: true,
        preOp: ""
    });
    function handleNumber(value) {
        let newValue = value;
        if (!num.isInitial) {
            newValue = num.curr + value;
        }
        setnum({ curr: newValue, total: num.total, isInitial: false, preOp: num.preOp });
    }
    function handleOperator(value) {
        const total = doCalculation();
        setnum({ curr: total.toString(), total: total.toString(), isInitial: true, preOp: value });
    }
    function doCalculation() {
        let total = parseInt(num.total);
        switch (num.preOp) {
            case "+":
                total += parseInt(num.curr);
                break;
            case "-":
                total -= parseInt(num.curr);
                break;
            case "X":
                total *= parseInt(num.curr);
                break;
            case "/":
                total /= parseInt(num.curr);
                break;
            default:
                total = parseInt(num.curr)
        }
        return total;
    }
    function handleClear() {
        setnum({
            curr: "0",
            total: "0",
            isInitial: true,
            preOp: ""
        });
    }
    function renderDisp() {
        return num.curr;
    }
    return (
        <div className="container justify-content-center calculator">
            <div className="display">
                <input className="form-control value" value={renderDisp()}></input>
            </div>
            <CalcButton className="btn btn-secondary" value="1" handleClick={handleNumber} />
            <CalcButton className="btn btn-secondary" value="2" handleClick={handleNumber} />
            <CalcButton className="btn btn-secondary" value="3" handleClick={handleNumber} />
            <CalcButton className="btn btn-warning" value="/" handleClick={handleOperator} />

            <CalcButton className="btn btn-secondary" value="4" handleClick={handleNumber} />
            <CalcButton className="btn btn-secondary" value="5" handleClick={handleNumber} />
            <CalcButton className="btn btn-secondary" value="6" handleClick={handleNumber} />
            <CalcButton className="btn btn-warning" value="X" handleClick={handleOperator} />

            <CalcButton className="btn btn-secondary" value="7" handleClick={handleNumber} />
            <CalcButton className="btn btn-secondary" value="8" handleClick={handleNumber} />
            <CalcButton className="btn btn-secondary" value="9" handleClick={handleNumber} />
            <CalcButton className="btn btn-warning" value="+" handleClick={handleOperator} />

            <CalcButton className="btn btn-secondary" value="C" handleClick={handleClear} />
            <CalcButton className="btn btn-secondary" value="0" handleClick={handleNumber} />
            <CalcButton className="btn btn-secondary" value="=" handleClick={handleOperator} />
            <CalcButton className="btn btn-warning" value="-" handleClick={handleOperator} />
        </div>
    )
}
function CalcButton(props) {
    return <button className={props.className} onClick={() => props.handleClick(props.value)}>{props.value}</button>
}
ReactDOM.render(<div className="container text-center"><Calculator /></div>, document.getElementById('root'));