import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreditcard]'
})
export class CreditcardDirective implements OnInit{

  constructor(
    private _eleRef : ElementRef,
    private _renderer : Renderer2
  ) { }

  ngOnInit(): void {
    this.createErrorElement(this._renderer.parentNode(this._eleRef.nativeElement))
  }

  @HostListener('keyup', ['$event'])
  onSearch(eve : Event){
    let inputControl = eve.target as HTMLInputElement

    let val = inputControl.value.replace(/\s+/g, '')
    console.log(val)

    if(val.length > 16){
      val = val.substring(0,16)
    }

    if(/[^\d]/.test(val)){
      inputControl.nextElementSibling?.classList.remove('d-none')
    }else{
      inputControl.nextElementSibling?.classList.add('d-none')
    }

    let finalVal = this.formatCreditCard(val)
    console.log(finalVal)

    inputControl.value = finalVal.join(" ")
  }

  formatCreditCard(str : string){
    let chunkedArr = []
    for (let i = 0; i < str.length; i = i+4) {
      chunkedArr.push(str.slice(i, i+4))
    }
     return chunkedArr
  }

  createErrorElement(div : HTMLDivElement){
    let strong = document.createElement('strong')
    strong.className = ('d-none text-danger')
    strong.innerText = 'Invalid Pattern!!!'
    div.append(strong)
  }

}
