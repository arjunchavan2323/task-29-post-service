import { Component, OnInit, ViewChild } from '@angular/core';
import { PostService } from '../../services/post.service';
import { SnackbarService } from '../../services/snackbar.service';
import { NgForm } from '@angular/forms';
import { ipost } from '../../model/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
@ViewChild('postfoen') postfoen!:NgForm
isineditmode :boolean=false
   editpost!:ipost
  constructor(private _postservice :PostService,
      private _snackbar : SnackbarService) { }

  ngOnInit(): void {
    this._postservice.editobservable
    .subscribe({
      next:data=> {
        this.postfoen.form.patchValue(data)
        this.isineditmode=true
        this.editpost=data

     
      }
      
    })
  }

  onsubmitpost(){



if(this.postfoen.valid){
  let new_post:ipost={
    ...this.postfoen.value,
    id:Date.now()
  }
  this._postservice.createaddpost(new_post)
  .subscribe({
    next:data=>{
      this._snackbar.opensnackbar(data.msg)
      this.postfoen.reset()
    }
  })
}
  }


onupdate(){
if(this.postfoen.valid){
  let new_update:ipost={
    ...this.postfoen.value,
    id:this.editpost.id
  }
  this._postservice.onupdatepost(new_update)
  .subscribe(
    {next:data=> {
    this._snackbar.opensnackbar(data.msg)
    this.postfoen.reset()
    this.isineditmode=false
  },
  error:err=> {
    this._snackbar.opensnackbar(err.msg)

  }
}
)
}
}
}


