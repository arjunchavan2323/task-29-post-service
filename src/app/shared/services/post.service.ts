import { Injectable } from '@angular/core';
import { ipost, ires } from '../model/post';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
 PostData:Array<ipost> = [
  {
    id: 101,
    title: "Learning JavaScript Basics",
    body: "JavaScript is a powerful programming language used for web development."
  },
  {
    id: 102,
    title: "Understanding Angular Framework",
    body: "Angular helps in building dynamic single-page applications efficiently."
  },
  {
    id: 103,
    title: "Introduction to Web Development",
    body: "Web development includes HTML, CSS, and JavaScript for building websites."
  }
];

private editsubject$:Subject<ipost>=new Subject<ipost>()

editobservable=this.editsubject$ as Observable <ipost>
  constructor() { }


editemitpatchvalue(editpost:ipost){
  this.editsubject$.next(editpost)
}


  fetchpost():Observable<Array<ipost>>{
        return of(this.PostData)
  }


  createaddpost(post:ipost):Observable<ires<ipost>>{
    this.PostData.push(post)
    return of({
      msg:`Post Item is ${post.title} Added  succefully`,
      data:post
    })
  }


  removedpost(postid:number):Observable<ires<ipost>>{
    let getindex=this.PostData.findIndex(p => (p.id===postid))
   let removed= this.PostData.splice(getindex, 1)
    return of({
      msg:`Post Item is ${removed[0].id} Removed are  succefully`,
      data:removed[0]
    })
  }

onupdatepost(update:ipost):Observable<ires<ipost>>{
  let getindex=this.PostData.findIndex(obj => (obj.id===update.id))
  this.PostData[getindex]=update
   return of({
      msg:`Post Item is ${update.title} update   succefully`,
      data:update
    })
}


}

