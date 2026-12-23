import os
from dotenv import load_dotenv
import psycopg
from psycopg.rows import dict_row
from fastapi import FastAPI, APIRouter
from pydantic import BaseModel, Field

load_dotenv(override=True)
app = FastAPI(title="Chapter 15 practice API")
router = APIRouter(prefix="/lesson-posts")


class PostInput(BaseModel):
    title: str = Field(min_length=1, max_length=160)


def connection():
    return psycopg.connect(os.environ["SUPABASE_DB_URL"])


@router.get("")
def list_posts():
    with connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute("select * from jomcode_lesson_posts order by id")
            return cur.fetchall()


app.include_router(router)


@router.post("", status_code=201)
def create_post(payload: PostInput):
    with connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(
                "insert into jomcode_lesson_posts(title) values (%s) returning *",
                (payload.title.strip(),))
            return cur.fetchone()

@router.put("/{post_id}")
def update_post(post_id: int, payload: PostInput):
    with connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(
                "update jomcode_lesson_posts set title=%s where id=%s returning *",
                (payload.title.strip(), post_id))
            row = cur.fetchone()
            if row is None:
                raise HTTPException(404, "Post not found")
            return row

@router.delete("/{post_id}", status_code=204)
def delete_post(post_id: int):
    with connection() as conn:
        with conn.cursor() as cur:
            cur.execute("delete from jomcode_lesson_posts where id=%s", (post_id,))
            if cur.rowcount == 0:
                raise HTTPException(404, "Post not found")
    return Response(status_code=204)
