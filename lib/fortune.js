const fortunesCookies = [
    "Conquer your fears or they will conquer you",
    "Rivers need springs",
    "Do not fear what you dont know",
    "You will have a pleasant surpise",
    "Whenever possible, keep it simple"
]


export default function getFortune()
{
    const idx = Math.floor(Math.random() * fortunesCookies.length);
    return fortunesCookies[idx]
}