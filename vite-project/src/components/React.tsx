import {Component} from 'react'

interface ReactState{
    company:string;
}

class React extends Component<Record<string,never>, ReactState> {
    constructor(props: Record<string,never>) {
        super(props)
        this.state = {
            company:"Rikkei Academy",
        }
    }

    changeCompany=()=>{
        this.setState({
            company: this.state.company==="Rikkei Academy" ? "RikkeiSoft" : "Rikkei Academy"
        })
    }

    render(){
        return (
            <div>
                <h1>Company: {this.state.company}</h1>
                <button onClick={this.changeCompany}>Change state</button>
            </div>
        )
    }
}

export default React
