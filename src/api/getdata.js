export const getData = async () => {
    try {
    const data = await fetch('https://pixabay.com/api/?key=55116474-4bdcce39f101af9db8ef0cc3b&q=yellow+flowers&image_type=photo&pretty=true')
    return await data.json()
    
    } catch(err) {
        console.log(err);
        return []
    }
}