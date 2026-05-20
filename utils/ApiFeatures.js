class ApiFeature {
    constructor(query, queryStr) {
        this.query = query,
            this.queryStr = queryStr
    }

    filter() {
        let queryObj = { ...this.queryStr }
        const excludedFilters = ["sort", "fields", "skip", "limit", "page", "search"]
        excludedFilters.map((key) => { delete queryObj[key] })
        let queryString = JSON.stringify(queryObj).replace(/\b(gt|lt|gte|lte)\b/g, (match) => `$${match}`)
        // console.log(queryObj)
        queryObj = JSON.parse(queryString)
        this.query = this.query.find(queryObj)
        // return the filtered instance
        return this
    }

    sort() {
        if (this.queryStr.sortby) {
            const sortBy = this.queryStr.fields.replaceAll(",", " ")
            // console.log(sortBy)
            this.query = this.query.sort(sortBy)
        } else {
            this.query = this.query.sort("-createdAt")
        }
        return this
    }

    search() {
        if (this.queryStr.search) {
            this.query = this.query.find({
                $or: [
                    { name: { $regex: `^${this.queryStr.search}`, $options: "i" } },
                    { description: { $regex: this.queryStr.search, $options: "i" } }
                ]
            })
        }
        return this
    }

    fields() {
        if (this.queryStr.fields) {
            const fields = this.queryStr.fields.replaceAll(",", " ")
            this.query = this.query.select(fields)
        }
        return this
    }

    pagination() {
        let page = this.queryStr.page || 1
        let limit = this.queryStr.limit || 10
        let skip = (page - 1) * limit
        this.query = this.query.skip(skip).limit(limit);
        return this

    }
}

module.exports = ApiFeature