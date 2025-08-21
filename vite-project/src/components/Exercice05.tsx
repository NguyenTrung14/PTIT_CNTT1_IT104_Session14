import React,{ Component, createRef } from "react";
import './Exercice05.css'

export default class Exersice05 extends Component{
    productCodeRef= createRef<HTMLInputElement>();
    productNameRef= createRef<HTMLInputElement>();
    priceRef= createRef<HTMLInputElement>();
    quantityRef=createRef<HTMLInputElement>();

    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const product = {
            productCode: this.productCodeRef.current?.value || "",
            productName: this.productNameRef.current?.value || "",
            price: Number(this.priceRef.current?.value) || 0,
            quantity: Number(this.quantityRef.current?.value) || 0,
  };
  console.log(product);
};


    render(){
        return(
            <form className="form" onSubmit={this.handleSubmit}>
                <h3>Them moi san pham</h3>

                <div className="productCode">
                    <label htmlFor="productCode">Ma san pham:</label>
                    <br />
                    <input type="text" id="productCode" ref={this.productCodeRef} />
                </div>
                <br />
                <div className="productName">
                    <label htmlFor="productName">Ten san pham: </label>
                    <br />
                    <input type="text" id="productName" ref={this.productNameRef} />
                </div>
                <br />
                <div className="price">
                    <label htmlFor="price">Gia: </label>
                    <br />
                    <input type="number" id="price" ref={this.priceRef} />
                </div>
                <br />
                <div className="quantity">
                    <label htmlFor="quantity">So luong: </label>
                    <br />
                    <input type="number" id="quantity" ref={this.quantityRef} />
                </div>
                <br />
                <button>Dang ky</button>
            </form>
        )
    }

}

