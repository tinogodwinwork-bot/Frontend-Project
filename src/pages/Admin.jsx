import { useState, useEffect } from "react";
import axios from "axios";

function Admin(){

const admin = JSON.parse(localStorage.getItem("admin"));

if(!admin){
return <h2>Access Denied</h2>;
}

const [name,setName]=useState("");
const [price,setPrice]=useState("");
const [image,setImage]=useState("");
const [description,setDescription]=useState("");

const [products,setProducts]=useState([]);

useEffect(()=>{
fetchProducts();
},[]);

const fetchProducts=async()=>{
const res=await axios.get("http://localhost:5000/api/products");
setProducts(res.data);
}

const addProduct=async()=>{

await axios.post("http://localhost:5000/api/products",{
name,
price,
image,
description
});

alert("Product Added");

fetchProducts();
}

const deleteProduct=async(id)=>{

await axios.delete(`http://localhost:5000/api/products/${id}`);

alert("Product Deleted");

fetchProducts();

}

return(

<div style={{padding:"20px"}}>

<h1>Admin Dashboard</h1>

<h2>Add Product</h2>

<input
placeholder="Product Name"
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input
placeholder="Price"
onChange={(e)=>setPrice(e.target.value)}
/>

<br/><br/>

<input
placeholder="Image URL"
onChange={(e)=>setImage(e.target.value)}
/>

<br/><br/>

<input
placeholder="Description"
onChange={(e)=>setDescription(e.target.value)}
/>

<br/><br/>

<button onClick={addProduct}>
Add Product
</button>

<hr/>

<h2>Products</h2>

<table border="1" cellPadding="10">

<thead>
<tr>
<th>Name</th>
<th>Price</th>
<th>Delete</th>
</tr>
</thead>

<tbody>

{products.map((p)=>(

<tr key={p._id}>
<td>{p.name}</td>
<td>₹{p.price}</td>
<td>
<button onClick={()=>deleteProduct(p._id)}>
Delete
</button>
</td>
</tr>
))}

</tbody>

</table>

</div>

);

}

export default Admin;
