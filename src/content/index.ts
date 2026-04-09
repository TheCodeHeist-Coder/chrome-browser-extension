
export default window.onload = () => {
    const element =document.createElement('h1');

    element.style.color = 'red'
    element.style.position= 'absolute'
    element.style.top = '0'
    element.style.right = '1'
    element.textContent = 'Hello from the Content Script';

    document.body.appendChild(element);
}