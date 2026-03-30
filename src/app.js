import { getData } from "./api/getdata";

getData().then(res => console.log(res.hits));