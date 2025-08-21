import {Component} from 'react'


interface Exersice01State{
    userName:string;
}

class Exersice01 extends Component<Record<string,never>, Exersice01State>{
    constructor(props:Record<string,never>) {
        super(props)
        this.state = {
            userName:"Nguyen Trung",
        }
    }

    componentDidMount(): void {
        console.log("Component da duoc mount");
    }

    render(){
        return (
             <div>
                <h1>Xin chào, {this.state.userName}!</h1>
            </div>
        )
    }
}

export default Exersice01
